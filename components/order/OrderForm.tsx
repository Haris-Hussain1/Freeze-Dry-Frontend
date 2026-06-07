"use client";

import { FormEvent, useState } from "react";

import CustomerInfo from "./CustomerInfo";
import OrderSummary from "./OrderSummary";
import { createOrder, type BillingDetails } from "@/services/orderService";
import { useCartStore } from "@/store/cartStore";

export default function OrderForm() {
  const { items, clearCart } = useCartStore();
  const [billingDetails, setBillingDetails] = useState<BillingDetails>({
    fullName: "",
    city: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (field: keyof BillingDetails, value: string) => {
    setBillingDetails((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (items.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      await createOrder(billingDetails, items);
      clearCart();
      setMessage("Order submitted successfully.");
    } catch {
      setMessage("Unable to submit order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">
        <CustomerInfo values={billingDetails} onChange={handleChange} />
        <OrderSummary isSubmitting={isSubmitting} />
      </form>

      {message && (
        <p className="mt-6 text-center text-sm text-[#0f172a]">
          {message}
        </p>
      )}
    </>
  );
}
