"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FaStripe } from "react-icons/fa";
// import { FaStripe } from "react-icons/fa"; // FontAwesome Stripe logo

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

function CardForm() {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();

  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const elementStyle = {
    style: {
      base: {
        fontSize: "16px",
        color: "#32325d",
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        "::placeholder": { color: "#a0aec0" },
      },
      invalid: { color: "#fa755a" },
    },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setError("");
    setLoading(true);

    try {
      // Create SetupIntent
      const res = await fetch("/api/create-setup-intent", { method: "POST" });
      const { clientSecret } = await res.json();

      const cardElement = elements.getElement(CardNumberElement);
      if (!cardElement) {
        setError("Card number is missing");
        setLoading(false);
        return;
      }

      // Confirm card setup
      const { setupIntent, error: stripeError } = await stripe.confirmCardSetup(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: { name },
          },
        }
      );

      if (stripeError) {
        setError(stripeError.message || "Failed to save card");
        toast.error(stripeError.message || "Failed to save card");
        setLoading(false);
        return;
      }

      // Save Payment Method ID to Supabase
      const saveRes = await fetch("/api/save-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentMethodId: setupIntent.payment_method,
          name,
        }),
      });

      if (!saveRes.ok) {
        const response = await saveRes.json();
        console.log(response.error);
        toast.error(response.error ?? "Error saving card to your account");
        setLoading(false);
        return;
      }

      toast.success("Card added successfully!");
      router.push("/account/cards");
    } catch (err) {
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[60%] max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
    >
      <h2 className="text-xl font-bold">Add Credit Card</h2>

      <label className="block text-sm font-medium">Name on Card</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="John Doe"
        className="border border-gray-300 rounded-lg p-3 w-full"
        required
      />

      <label className="block text-sm font-medium">Card Number</label>
      <div className="border border-gray-300 rounded-lg p-3">
        <CardNumberElement options={elementStyle} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Expiry Date</label>
          <div className="border border-gray-300 rounded-lg p-3">
            <CardExpiryElement options={elementStyle} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">CVC</label>
          <div className="border border-gray-300 rounded-lg p-3">
            <CardCvcElement options={elementStyle} />
          </div>
        </div>
      </div>

      {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

      <button
        type="submit"
        disabled={!stripe || loading}
        className={`${
          loading ? "bg-gray-400" : "bg-emerald-600 hover:bg-emerald-700"
        } text-white px-4 py-2 rounded-md w-full font-semibold cursor-pointer`}
      >
        {loading ? "Saving..." : "Save Card"}
      </button>

      {/* Powered by Stripe */}
      <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mt-4">
        <span>Powered by</span>
        <FaStripe className="text-emerald-600 text-lg" size={40} />
      </div>
    </form>
  );
}

export default function AddCardPageComponent() {
  return (
    <Elements stripe={stripePromise}>
      <CardForm />
    </Elements>
  );
}
