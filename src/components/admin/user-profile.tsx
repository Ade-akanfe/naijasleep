"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import BillNow from "./bill-now";
import { Loader } from "lucide-react";
import { toast } from "sonner";
import Bookings from "@/types/booking-type";
import { ProfileUser } from "@/types/user-type";
import CardInterface from "@/types/card";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
  const params = useParams();
  const userId = params.id as string;

  const [profile, setProfile] = useState<ProfileUser | null>(null);
  const [slots, setSlots] = useState<Bookings[]>([]);
  const [cards, setCards] = useState<CardInterface[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [billingAmount, setBillingAmount] = useState<number>(0);
  const [isBilling, setIsBilling] = useState(false);

  const supabase = createClient();

  const fetchData = async () => {
    setLoading(true);

    // Fetch profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();
    setProfile(profileData);

    // Fetch slots for this user
    const { data: slotData } = await supabase
      .from("calendar_slots")
      .select("*")
      .eq("booked_by", userId)
      .order("start_time", { ascending: false });
    setSlots(slotData || []);

    // Fetch cards for this user
    const { data: cardData } = await supabase
      .from("cards")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    setCards(cardData || []);

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  const billCard = async (card: CardInterface) => {
    if (!selectedSlotId || billingAmount <= 0) {
      toast.warning("Please select a slot and price before billing.");
      return;
    }

    try {
      setIsBilling(true);

      const res = await fetch("/api/bill-card", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cardId: card.id,
          slotId: selectedSlotId,
          amount: billingAmount,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Billing failed");

      toast.success(`✅ ${data.message}`);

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
    { key: "hippa_pdf", label: "HIPAA Consent Form" },
    { key: "sleep_bang_pdf", label: "Sleep Bang Form" },
    { key: "sleep_auth_pdf", label: "Sleep Authorization Form" },
    { key: "sleep_epworth_pdf", label: "Epworth Sleepiness Scale" },
    {
      key: "sleep_history_questionnaire_pdf",
      label: "Sleep History Questionnaire",
    },
    { key: "consent_pdf", label: "Patient Consent Form" },
    { key: "registration_pdf", label: "Registration Form" },
    { key: "insurance_card", label: "Insurance Card" },
  ];

  const handleDownload = (url: string | null) => {
    if (url) window.open(url);
  };

  return (
    <div className="w-full mx-auto lg:p-6 space-y-8">
      {/* Profile Info */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h1 className="text-2xl font-bold mb-4">{profile?.full_name}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <p>
            <strong>Email:</strong> {profile?.email}
          </p>
          <p>
            <strong>Phone:</strong> {profile?.phone}
          </p>
          <p>
            <strong>DOB:</strong>{" "}
            {profile?.dob ? new Date(profile?.dob).toLocaleDateString() : "—"}
          </p>
          <p>
            <strong>Sex:</strong> {profile?.sex || "—"}
          </p>
          <p>
            <strong>Language:</strong> {profile?.language || "—"}
          </p>
          <p>
            <strong>Premium:</strong> {profile?.is_premium ? "✅ Yes" : "❌ No"}
          </p>
          <p>
            <strong>Address 1:</strong> {profile?.address1 || "—"}
          </p>
          <p>
            <strong>Address 2:</strong> {profile?.address2 || "—"}
          </p>
          <p>
            <strong>City:</strong> {profile?.city || "—"}
          </p>
          <p>
            <strong>State:</strong> {profile?.state || "—"}
          </p>
          <p>
            <strong>Zip:</strong> {profile?.zip || "—"}
          </p>
          <p>
            <strong>Address:</strong> {profile?.address || "—"}
          </p>
        </div>
      </div>

      {/* Slots */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Booked Slots</h2>
        {slots.length === 0 ? (
          <p className="text-gray-500">No slots booked.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3">Start</th>
                  <th className="p-3">End</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Completed</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Client Message</th>
                  <th className="p-3">Amount Billed</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => (
                  <tr key={slot.id} className="border-t">
                    <td className="p-3">
                      {new Date(slot.start_time!).toLocaleString()}
                    </td>
                    <td className="p-3">
                      {new Date(slot.end_time!).toLocaleString()}
                    </td>
                    <td className="p-3">{slot.status}</td>
                    <td className="p-3">{slot.completed ? "✅" : "❌"}</td>
                    <td className="p-3">{slot.type || "—"}</td>
                    <td className="p-3">
                      {slot.client_message
                        ? slot.client_message.length > 40
                          ? slot.client_message.slice(0, 40) + "..."
                          : slot.client_message
                        : "—"}
                    </td>
                    <td className="p-3">
                      <BillNow
                        slot={slot}
                        onPriceSelect={(slotId, price) => {
                          setBillingAmount(+price);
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
      </div>

      {/* Cards */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Payment Methods</h2>
        {cards.length === 0 ? (
          <p className="text-gray-500">No saved cards.</p>
        ) : (
          <div className="space-y-4">
            {cards.map((card) => {
              // Find the slot the user selected (so we can check billing status)
              const selectedSlotObj = slots.find(
                (s) => s.id === selectedSlotId
              );

              const isSlotAlreadyBilled =
                (selectedSlotObj?.amount_billed as number) > 0 ||
                selectedSlotObj?.completed ||
                selectedSlotObj?.status === "cancelled";

              return (
                <div
                  key={card.id}
                  className="flex justify-between items-center bg-gray-50 p-4 rounded-lg border"
                >
                  <div>
                    <p className="font-semibold capitalize">
                      {card.card_brand} ****{card.card_last4}
                    </p>
                    <p className="text-sm text-gray-500">
                      Expires {card.exp_month}/{card.exp_year}
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setSelectedCardId(card.id!);
                      billCard(card);
                    }}
                    disabled={
                      isBilling ||
                      !selectedSlotId ||
                      billingAmount <= 0 ||
                      isSlotAlreadyBilled
                    }
                    className={`bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed ${isSlotAlreadyBilled ? "cursor-not-allowed" : ""
                      }`}
                  >
                    {isSlotAlreadyBilled
                      ? "Already Billed"
                      : isBilling && selectedCardId === card.id
                        ? "Billing..."
                        : "Bill Now"}
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* This is the slot to show all consent form and status plus download button  */}

      <Card className="w-full mx-auto mt-6">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            Form Completion Status
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {forms.map((form) => {
            const filled = profile && profile[form.key as keyof ProfileUser];
            console.log(filled);
            return (
              <div
                key={form.key}
                className="flex justify-between items-center border rounded-lg p-3"
              >
                <div className="flex flex-col">
                  <span className="font-medium">{form.label}</span>
                  <Badge
                    className={`w-fit mt-1 ${filled ? "bg-green-100 text-green-800" : "bg-red-100 text-yellow-200"}`}
                  >
                    {filled ? "Completed" : "Pending"}
                  </Badge>
                </div>

                <Button
                  variant="outline"
                  disabled={!filled}
                  onClick={() => handleDownload(filled as string)}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card className="w-full mx-auto mt-6">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Bill</CardTitle>
        </CardHeader>

        {/* Have a form with enter amount to bill again with a button*/}

        <CardContent className="space-y-4">
          {/* let's select a card to bill */}
          <div className="flex flex-col space-y-2">
            <label htmlFor="select_card" className="font-medium">
              Select Card to Bill
            </label>
            <select
              id="select_card"
              className="border rounded-lg p-2 w-full"
              value={selectedCardId || ""}
              onChange={(e) => setSelectedCardId(e.target.value)}
            >
              <option value="" disabled>
                -- Select a Card --
              </option>
              {cards.map((card) => (
                <option key={card.id} value={card.id}>
                  {card.card_brand} ****{card.card_last4} (Exp: {card.exp_month}
                  /{card.exp_year})
                </option>
              ))}
            </select>
          </div>
          {/* pick the slot to bill for */}
          <div className="flex flex-col space-y-2">
            <label htmlFor="select_slot" className="font-medium">
              Select Appointment to Bill
            </label>
            <select
              id="select_slot"
              className="border rounded-lg p-2 w-full"
              value={selectedSlotId || ""}
              onChange={(e) => setSelectedSlotId(e.target.value)}
            >
              <option value="" disabled>
                -- Select an Appointment --
              </option>
              {slots
                .filter((s) => s.status !== "cancelled")
                .map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {new Date(slot.start_time!).toLocaleString()} -{" "}
                    {new Date(slot.end_time!).toLocaleString()} (
                    {slot.type || "—"})
                  </option>
                ))}
            </select>
          </div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="re_bill_amount" className="font-medium">
              Enter Amount to Bill Again
            </label>
            <input
              type="number"
              id="re_bill_amount"
              className="border rounded-lg p-2 w-full"
              value={billingAmount}
              onChange={(e) => setBillingAmount(+e.target.value)}
              min={0}
            />
          </div>
          <Button
            onClick={() => {
              const card = cards.find((c) => c.id === selectedCardId);
              if (card) billCard(card);
            }}
            disabled={
              isBilling ||
              !selectedSlotId ||
              billingAmount <= 0 ||
              !selectedCardId
            }
            className="bg-emerald-500 hover:bg-emerald-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isBilling ? "Billing..." : "Bill Again"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
