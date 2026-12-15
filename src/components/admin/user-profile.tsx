"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import BillNow from "./bill-now";
import {
  CalendarDays,
  CreditCard,
  Download,
  FileCheck2,
  Loader,
  RefreshCw,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import Bookings from "@/types/booking-type";
import { ProfileUser } from "@/types/user-type";
import CardInterface from "@/types/card";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { formatNairaInput, parseNairaInput } from "@/utils/payments/amount";
import {
  SERVICE_PRICES,
  findServicePrice,
} from "@/config/service-pricing";

type ProfileTab = "profile" | "bookings" | "payments" | "forms";

const PROFILE_TABS: {
  id: ProfileTab;
  label: string;
  icon: typeof UserRound;
}[] = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "forms", label: "Forms", icon: FileCheck2 },
];

type AdminCard = CardInterface & {
  id: string;
  billingProvider: "paystack" | "legacy";
  reusable?: boolean | null;
  is_default?: boolean;
};

type PaymentTransaction = {
  id: string;
  kind: "authorization" | "charge";
  amount: number;
  currency: string;
  status: string;
  description: string;
  failure_reason: string | null;
  created_at: string;
  payment_methods?: { last4: string; brand: string | null } | null;
};

export default function ProfilePage() {
  const params = useParams();
  const userId = params.id as string;

  const [profile, setProfile] = useState<ProfileUser | null>(null);
  const [slots, setSlots] = useState<Bookings[]>([]);
  const [cards, setCards] = useState<AdminCard[]>([]);
  const [paymentTransactions, setPaymentTransactions] = useState<
    PaymentTransaction[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [billingAmountInput, setBillingAmountInput] = useState("");
  const [selectedServiceKey, setSelectedServiceKey] = useState<string>("custom");
  const [billingMode, setBillingMode] = useState<"fixed" | "custom">("custom");
  const [isBilling, setIsBilling] = useState(false);
  const [updatingBookingId, setUpdatingBookingId] = useState<string | null>(
    null,
  );
  const billingAmount = parseNairaInput(billingAmountInput);

  const supabase = createClient();

  const fetchData = async () => {
    setLoading(true);
    setProfile(null);
    setSlots([]);
    setCards([]);
    setPaymentTransactions([]);
    try {
      const profileResponse = await fetch(
        `/api/admin/users/${encodeURIComponent(userId)}`,
      );
      const profileResult = await profileResponse.json();
      if (!profileResponse.ok || !profileResult.profile) {
        console.error("Failed to fetch user profile:", profileResult);
        toast.error(profileResult.error || "Failed to load user profile.");
        return;
      }

      const profileData = profileResult.profile as ProfileUser;
      const resolvedUserId = profileData.id;
      setProfile(profileData);

      const { data: slotData, error: slotError } = await supabase
        .from("calendar_slots")
        .select("*")
        .eq("booked_by", resolvedUserId)
        .order("start_time", { ascending: false });
      if (slotError) {
        console.error("Failed to fetch user bookings:", slotError);
        toast.error("Failed to load user bookings.");
      }
      setSlots(slotData || []);

      const { data: cardData, error: cardError } = await supabase
        .from("cards")
        .select(
          "id,user_id,name,card_brand,card_last4,exp_month,exp_year,funding",
        )
        .eq("user_id", resolvedUserId)
        .order("created_at", { ascending: false });

      if (cardError) {
        console.error("Failed to fetch saved cards:", cardError);
        toast.error("Failed to load saved payment methods.");
      }

      const [paymentMethodsResponse, transactionsResponse] = await Promise.all([
        fetch(
          `/api/admin/users/${encodeURIComponent(resolvedUserId)}/payment-methods`,
        ),
        fetch(
          `/api/admin/users/${encodeURIComponent(resolvedUserId)}/transactions`,
        ),
      ]);
      const [paymentMethodsData, transactionsData] = await Promise.all([
        paymentMethodsResponse.json(),
        transactionsResponse.json(),
      ]);

      if (!paymentMethodsResponse.ok) {
        console.error(
          "Failed to fetch Paystack payment methods:",
          paymentMethodsData,
        );
        toast.error(
          paymentMethodsData.error || "Failed to load Paystack cards.",
        );
      }
      if (!transactionsResponse.ok) {
        console.error("Failed to fetch payment history:", transactionsData);
        toast.error(
          transactionsData.error || "Failed to load payment history.",
        );
      }

      const paystackCard: AdminCard[] = (paymentMethodsData.methods || []).map(
        (method: {
          id: string;
          last4: string;
          brand: string | null;
          card_type: string | null;
          exp_month: number | null;
          exp_year: number | null;
          bank: string | null;
          reusable: boolean;
          is_default: boolean;
        }) => ({
          id: method.id,
          user_id: resolvedUserId,
          payment_method_id: method.id,
          name: method.brand || method.card_type || "Paystack",
          card_brand: method.brand || method.card_type || "Paystack",
          card_last4: method.last4,
          exp_month: method.exp_month || undefined,
          exp_year: method.exp_year || undefined,
          funding: method.bank || undefined,
          reusable: method.reusable,
          is_default: method.is_default,
          billingProvider: "paystack",
        }),
      );

      const legacyCards: AdminCard[] = (cardData || []).map((card) => ({
        id: card.id,
        user_id: card.user_id,
        name: card.name,
        card_brand: card.card_brand,
        card_last4: card.card_last4,
        exp_month: card.exp_month,
        exp_year: card.exp_year,
        funding: card.funding,
        billingProvider: "legacy",
      }));

      const profileCard: AdminCard[] =
        profileData.card_last4 && /^\d{4}$/.test(profileData.card_last4)
          ? [
              {
                id: `profile-${resolvedUserId}`,
                user_id: resolvedUserId,
                name: profileData.card_brand || "Card",
                card_brand: profileData.card_brand || "Card",
                card_last4: profileData.card_last4,
                exp_month: profileData.card_exp_month || undefined,
                exp_year: profileData.card_exp_year || undefined,
                funding: profileData.card_bank || undefined,
                reusable: profileData.card_reusable,
                billingProvider: "legacy",
              },
            ]
          : [];
      const allCards = [...paystackCard, ...legacyCards, ...profileCard];
      const seenCards = new Set<string>();
      setCards(
        allCards.filter((card) => {
          const key = [
            (card.card_brand || card.name || "card").toLowerCase(),
            card.card_last4 || "",
            card.exp_month || "",
            card.exp_year || "",
          ].join(":");
          if (seenCards.has(key)) return false;
          seenCards.add(key);
          return true;
        }),
      );
      setPaymentTransactions(transactionsData.transactions || []);
    } catch (error) {
      console.error("Failed to load admin user profile:", error);
      toast.error("Failed to load admin user profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  const setBookingCompleted = async (slot: Bookings) => {
    if (!slot.id || !profile?.id) return;

    setUpdatingBookingId(slot.id);
    try {
      const response = await fetch(
        `/api/admin/users/${encodeURIComponent(profile.id)}/bookings/${encodeURIComponent(slot.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ completed: !slot.completed }),
        },
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to update booking");
      }

      setSlots((current) =>
        current.map((item) =>
          item.id === slot.id
            ? { ...item, completed: result.booking.completed }
            : item,
        ),
      );
      toast.success(
        result.booking.completed
          ? "Booking marked as completed."
          : "Booking marked as not completed.",
      );
    } catch (error) {
      console.error("Failed to update booking completion:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to update booking",
      );
    } finally {
      setUpdatingBookingId(null);
    }
  };

  const billCard = async (card: CardInterface) => {
    if (!("billingProvider" in card) || card.billingProvider !== "paystack") {
      toast.warning("Only saved Paystack cards can be billed.");
      return;
    }

    if (!selectedSlotId || billingAmount <= 0) {
      toast.warning("Please select a slot and price before billing.");
      return;
    }

    try {
      setIsBilling(true);

      const res = await fetch("/api/admin/charge-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: profile?.id || userId,
          paymentMethodId: card.id,
          bookingId: selectedSlotId,
          amount: billingAmount,
          idempotencyKey: crypto.randomUUID(),
        }),
      });

      const data = await res.json();
      if (!res.ok && !data.status) {
        throw new Error(data.error || data.message || "Billing failed");
      }

      if (data.status === "successful") {
        toast.success(data.message || "User charged successfully");
      } else if (data.status === "failed") {
        toast.error(data.message || "The payment failed");
      } else {
        toast.warning(data.message || "Payment is still processing");
      }

      // Optional refresh
      fetchData();
    } catch (err: unknown) {
      console.error("Billing error:", err);

      if (err instanceof Error) {
        toast.error(err.message);
      } else if (typeof err === "object" && err !== null && "message" in err) {
        // for cases like API errors that return { message: string }
        toast.error(String((err as { message: unknown }).message));
      } else {
        toast.error("Something went wrong while billing");
      }
    } finally {
      setIsBilling(false);
    }
  };

  if (loading)
    return (
      <p className="w-full h-full flex justify-center items-center">
        <Loader className="animate-spin" color="purple" />
      </p>
    );

  if (!profile)
    return <p className="p-6 text-center text-red-500">Profile not found.</p>;

  const forms = [
    {
      key: "registration_pdf",
      label: "Registration Form",
      fileName: "Registration.pdf",
    },
    {
      key: "sleep_history_questionnaire_pdf",
      label: "Sleep History Questionnaire",
      fileName: "Sleep-History-Questionnaire.pdf",
    },
    {
      key: "consent_pdf",
      label: "Patient Consent Form",
      fileName: "Patient-Consent.pdf",
    },
    {
      key: "hippa_pdf",
      label: "Privacy Notice",
      fileName: "Privacy-Notice.pdf",
    },
    {
      key: "sleep_bang_pdf",
      label: "STOP-BANG Form",
      fileName: "Sleep-STOP-BANG.pdf",
    },
    {
      key: "sleep_auth_pdf",
      label: "Sleep Authorization Form",
      fileName: "Sleep-Authorization.pdf",
    },
    {
      key: "sleep_epworth_pdf",
      label: "Epworth Sleepiness Scale",
      fileName: "Epworth-Scale.pdf",
    },
    {
      key: "insurance_card",
      label: "Insurance Card",
      fileName: "Insurance-Card",
    },
  ];

  const handleDownload = (url: string | null, fileName: string) => {
    if (!url) return;
    try {
      const downloadUrl = new URL(url);
      const extension = downloadUrl.pathname.match(/\.([a-z0-9]+)$/i)?.[1];
      const downloadName =
        extension && !/\.[a-z0-9]+$/i.test(fileName)
          ? `${fileName}.${extension}`
          : fileName;
      downloadUrl.searchParams.set("download", downloadName);
      window.open(downloadUrl.toString(), "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("Invalid submitted form URL:", error);
      toast.error("Could not download this form.");
    }
  };

  const completedFormCount = forms.filter((form) =>
    Boolean(profile[form.key as keyof ProfileUser]),
  ).length;
  const completedBookingCount = slots.filter((slot) => slot.completed).length;
  const paystackCards = cards.filter(
    (card) => card.billingProvider === "paystack",
  );
  const address = [
    profile.address1,
    profile.address2,
    profile.city,
    profile.state,
    profile.zip,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="mx-auto w-full space-y-6 p-4 lg:p-6">
      <header className="rounded-3xl bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-800 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl font-bold ring-1 ring-white/20">
              {(profile.full_name || profile.email || "?")
                .trim()
                .slice(0, 1)
                .toUpperCase()}
            </div>
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge className="border-0 bg-emerald-300/15 text-emerald-100">
                  NGN profile
                </Badge>
                <Badge
                  className={
                    profile.is_premium
                      ? "border-0 bg-amber-300/15 text-amber-100"
                      : "border-0 bg-white/10 text-slate-100"
                  }
                >
                  {profile.is_premium ? "Premium" : "Standard"}
                </Badge>
              </div>
              <h1 className="text-2xl font-bold sm:text-3xl">
                {profile.full_name || "User profile"}
              </h1>
              <p className="mt-1 text-sm text-emerald-50/90">{profile.email}</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => void fetchData()}
            disabled={loading}
            className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <RefreshCw className="mr-2 size-4" />
            Refresh profile
          </Button>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Bookings",
            value: slots.length,
            detail: `${completedBookingCount} completed`,
            icon: CalendarDays,
          },
          {
            label: "Paystack cards",
            value: paystackCards.length,
            detail: "Available for admin billing",
            icon: CreditCard,
          },
          {
            label: "Payment records",
            value: paymentTransactions.length,
            detail: "Recent transactions",
            icon: RefreshCw,
          },
          {
            label: "Forms",
            value: `${completedFormCount}/${forms.length}`,
            detail: "Submitted documents",
            icon: FileCheck2,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="rounded-2xl border-slate-200">
              <CardContent className="flex items-start justify-between p-5">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
                </div>
                <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-800">
                  <Icon className="size-5" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <div
        role="tablist"
        aria-label="Profile workspace"
        className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-2 sm:grid-cols-4"
      >
        {PROFILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`profile-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`profile-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                selected
                  ? "bg-emerald-800 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="size-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "profile" && (
        <section
          id="profile-panel-profile"
          role="tabpanel"
          aria-labelledby="profile-tab-profile"
          className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]"
        >
          <Card className="rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Profile details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {[
                ["Email", profile.email],
                ["Phone", profile.phone],
                [
                  "Date of birth",
                  profile.dob
                    ? new Date(profile.dob).toLocaleDateString()
                    : null,
                ],
                ["Sex", profile.sex],
                ["Language", profile.language],
                ["Address", address],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {label}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-slate-900">
                    {value || "—"}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Account snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                <span className="text-sm text-slate-600">Country/currency</span>
                <Badge className="bg-emerald-100 text-emerald-900">
                  {profile.profile_country || "NGN"}
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                <span className="text-sm text-slate-600">Membership</span>
                <span className="text-sm font-semibold text-slate-900">
                  {profile.is_premium ? "Premium" : "Standard"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                <span className="text-sm text-slate-600">Completed forms</span>
                <span className="text-sm font-semibold text-slate-900">
                  {completedFormCount} of {forms.length}
                </span>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setActiveTab("forms")}
              >
                Review submitted forms
              </Button>
            </CardContent>
          </Card>
        </section>
      )}

      {activeTab === "bookings" && (
        <section
          id="profile-panel-bookings"
          role="tabpanel"
          aria-labelledby="profile-tab-bookings"
        >
          <Card className="rounded-2xl border-slate-200">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-lg">Booked slots</CardTitle>
                  <p className="mt-1 text-sm text-slate-500">
                    {slots.length} total · {completedBookingCount} completed
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {slots.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
                  No slots booked.
                </p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[900px] border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                        <th className="p-3">Start</th>
                        <th className="p-3">End</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Completed</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Client message</th>
                        <th className="p-3">Amount billed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {slots.map((slot) => (
                        <tr
                          key={slot.id}
                          className="border-t border-slate-100 align-top hover:bg-slate-50/70"
                        >
                          <td className="whitespace-nowrap p-3">
                            {slot.start_time
                              ? new Date(slot.start_time).toLocaleString()
                              : "—"}
                          </td>
                          <td className="whitespace-nowrap p-3">
                            {slot.end_time
                              ? new Date(slot.end_time).toLocaleString()
                              : "—"}
                          </td>
                          <td className="p-3">
                            <Badge
                              className={
                                slot.status === "confirmed"
                                  ? "bg-emerald-100 text-emerald-900"
                                  : "bg-slate-100 text-slate-700"
                              }
                            >
                              {slot.status || "Unknown"}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => void setBookingCompleted(slot)}
                              disabled={
                                !slot.id || updatingBookingId === slot.id
                              }
                              aria-label={
                                slot.completed
                                  ? "Mark booking not completed"
                                  : "Mark booking completed"
                              }
                            >
                              {updatingBookingId === slot.id
                                ? "Saving..."
                                : slot.completed
                                  ? "Completed"
                                  : "Not completed"}
                            </Button>
                          </td>
                          <td className="p-3">{slot.type || "—"}</td>
                          <td className="max-w-xs p-3 text-slate-600">
                            {slot.client_message || "—"}
                          </td>
                          <td className="min-w-[220px] p-3">
                            <BillNow
                              slot={slot}
                              onPriceSelect={(slotId, price) => {
                                setBillingAmountInput(
                                  formatNairaInput(String(price)),
                                );
                                setSelectedSlotId(slotId);
                              }}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      )}

      {activeTab === "payments" && (
        <section
          id="profile-panel-payments"
          role="tabpanel"
          aria-labelledby="profile-tab-payments"
          className="space-y-5"
        >
          <Card className="rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Payment methods</CardTitle>
            </CardHeader>
            <CardContent>
              {cards.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
                  No saved cards.
                </p>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {cards.map((card) => (
                    <div
                      key={card.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div>
                        <p className="font-semibold capitalize text-slate-900">
                          {card.card_brand || "Card"} ****{card.card_last4}
                        </p>
                        {card.exp_month && card.exp_year ? (
                          <p className="mt-1 text-sm text-slate-500">
                            Expires {card.exp_month}/{card.exp_year}
                          </p>
                        ) : null}
                        {"is_default" in card && card.is_default ? (
                          <Badge className="mt-2 bg-emerald-100 text-emerald-900">
                            Default
                          </Badge>
                        ) : null}
                      </div>
                      {card.billingProvider === "paystack" ? (
                        <Button
                          onClick={() => {
                            setSelectedCardId(card.id);
                            document
                              .getElementById("charge-card-form")
                              ?.scrollIntoView({
                                behavior: "smooth",
                                block: "center",
                              });
                          }}
                          disabled={card.reusable === false}
                          className="shrink-0 bg-emerald-800 text-white hover:bg-emerald-900"
                        >
                          Use for billing
                        </Button>
                      ) : (
                        <span className="text-right text-xs text-slate-500">
                          Legacy card
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Payment history</CardTitle>
            </CardHeader>
            <CardContent>
              {paymentTransactions.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
                  No Paystack transactions.
                </p>
              ) : (
                <div className="space-y-3">
                  {paymentTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-medium text-slate-900">
                          {transaction.description}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {new Date(transaction.created_at).toLocaleString()}
                          {transaction.payment_methods?.last4
                            ? ` · ${transaction.payment_methods.brand || "Card"} ****${transaction.payment_methods.last4}`
                            : ""}
                        </p>
                        {transaction.failure_reason ? (
                          <p className="mt-1 text-sm text-red-600">
                            {transaction.failure_reason}
                          </p>
                        ) : null}
                      </div>
                      <div className="sm:text-right">
                        <p className="font-semibold text-slate-900">
                          {new Intl.NumberFormat("en-NG", {
                            style: "currency",
                            currency: transaction.currency,
                          }).format(transaction.amount / 100)}
                        </p>
                        <Badge className="mt-1 bg-slate-100 capitalize text-slate-700">
                          {transaction.status.replaceAll("_", " ")}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card id="charge-card-form" className="rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">
                Charge a saved Paystack card
              </CardTitle>
              <p className="text-sm text-slate-500">
                Select a confirmed booking and amount before billing.
              </p>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="select_card" className="text-sm font-medium">
                  Payment method
                </label>
                <select
                  id="select_card"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3"
                  value={selectedCardId || ""}
                  onChange={(event) => setSelectedCardId(event.target.value)}
                >
                  <option value="" disabled>
                    Select a saved Paystack card
                  </option>
                  {paystackCards.map((card) => (
                    <option key={card.id} value={card.id}>
                      {card.card_brand || "Paystack"} ****{card.card_last4}
                      {card.is_default ? " (Default)" : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="select_slot" className="text-sm font-medium">
                  Booking
                </label>
                <select
                  id="select_slot"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3"
                  value={selectedSlotId || ""}
                  onChange={(event) => {
                    const slotId = event.target.value;
                    setSelectedSlotId(slotId);
                    const slot = slots.find((item) => item.id === slotId);
                    const service = findServicePrice(slot?.type);

                    if (service?.key && service.priceKobo !== null) {
                      setSelectedServiceKey(service.key);
                      setBillingMode("fixed");
                      setBillingAmountInput(
                        formatNairaInput(
                          String(service.priceKobo / 100),
                        ),
                      );
                    } else if (service?.key === "cpap") {
                      setSelectedServiceKey("cpap");
                      setBillingMode("custom");
                      setBillingAmountInput("");
                    } else {
                      setSelectedServiceKey("custom");
                      setBillingMode("custom");
                      setBillingAmountInput(
                        slot?.amount_billed
                          ? formatNairaInput(
                              String(Number(slot.amount_billed) / 100),
                            )
                          : "",
                      );
                    }
                  }}
                >
                  <option value="" disabled>
                    Select a booking
                  </option>
                  {slots
                    .filter(
                      (slot) => slot.status !== "cancelled",
                    )
                    .map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.start_time
                          ? new Date(slot.start_time).toLocaleString()
                          : "Booking"}{" "}
                        — {slot.type || "Appointment"}
                        {Number(slot.amount_billed || 0) > 0
                          ? ` — Billed ${formatNairaInput(
                              String(Number(slot.amount_billed) / 100),
                            )}`
                          : ""}
                      </option>
                    ))}
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <label htmlFor="billing_service" className="text-sm font-medium">
                      Service / type
                    </label>
                    <select
                      id="billing_service"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3"
                      value={selectedServiceKey}
                      onChange={(event) => {
                        const key = event.target.value;
                        setSelectedServiceKey(key);
                        const service = SERVICE_PRICES.find(
                          (item) => item.key === key,
                        );
                        if (service && service.priceKobo !== null) {
                          setBillingMode("fixed");
                          setBillingAmountInput(
                            formatNairaInput(
                              String(service.priceKobo / 100),
                            ),
                          );
                        } else {
                          setBillingMode("custom");
                          setBillingAmountInput("");
                        }
                      }}
                      disabled={!selectedSlotId}
                    >
                      <option value="custom">Custom / variable</option>
                      {SERVICE_PRICES.map((service) => (
                        <option key={service.key} value={service.key}>
                          {service.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="billing_mode" className="text-sm font-medium">
                      Price mode
                    </label>
                    <select
                      id="billing_mode"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3"
                      value={billingMode}
                      onChange={(event) => {
                        const mode = event.target.value as "fixed" | "custom";
                        setBillingMode(mode);
                        if (mode === "fixed") {
                          const service = SERVICE_PRICES.find(
                            (item) => item.key === selectedServiceKey,
                          );
                          if (service?.priceKobo != null) {
                            setBillingAmountInput(
                              formatNairaInput(
                                String(service.priceKobo / 100),
                              ),
                            );
                          }
                        }
                      }}
                      disabled={!selectedSlotId}
                    >
                      <option value="fixed">Fixed price</option>
                      <option value="custom">Custom amount</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="re_bill_amount" className="text-sm font-medium">
                      Amount (NGN)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      id="re_bill_amount"
                      className="h-11 w-full rounded-xl border border-slate-200 px-3"
                      value={billingAmountInput}
                      readOnly={billingMode === "fixed"}
                      onChange={(event) =>
                        setBillingAmountInput(formatNairaInput(event.target.value))
                      }
                      placeholder="Enter amount in naira"
                    />
                    <p className="text-xs text-slate-500">
                      Fixed prices are converted to kobo automatically.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={() => {
                    const card = paystackCards.find(
                      (item) => item.id === selectedCardId,
                    );
                    if (card) billCard(card);
                  }}
                  disabled={
                    isBilling ||
                    !selectedSlotId ||
                    billingAmount <= 0 ||
                    !paystackCards.some(
                      (card) => card.id === selectedCardId && card.reusable,
                    )
                  }
                  className="h-11 w-full bg-emerald-800 text-white hover:bg-emerald-900"
                >
                  {isBilling ? "Charging..." : "Charge card"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {activeTab === "forms" && (
        <section
          id="profile-panel-forms"
          role="tabpanel"
          aria-labelledby="profile-tab-forms"
        >
          <Card className="rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Submitted forms</CardTitle>
              <p className="text-sm text-slate-500">
                {completedFormCount} of {forms.length} documents completed
              </p>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {forms.map((form) => {
                const filled = profile[form.key as keyof ProfileUser];
                return (
                  <div
                    key={form.key}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                  >
                    <div>
                      <p className="font-medium text-slate-900">{form.label}</p>
                      <Badge
                        className={
                          filled
                            ? "mt-2 bg-emerald-100 text-emerald-900"
                            : "mt-2 bg-amber-100 text-amber-900"
                        }
                      >
                        {filled ? "Completed" : "Pending"}
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      disabled={!filled}
                      onClick={() =>
                        handleDownload(filled as string, form.fileName)
                      }
                    >
                      <Download className="mr-2 size-4" />
                      Download
                    </Button>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}
