"use client";

import CustomerInfo from "./CustomerInfo";
import OrderSummary from "./OrderSummary";

export default function OrderForm() {
  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <CustomerInfo />
      <OrderSummary />
    </div>
  );
}