"use client";

import { useLanguageStore } from "@/store/languageStore";
import type { BillingDetails } from "@/services/orderService";

type CustomerInfoProps = {
  values: BillingDetails;
  onChange: (field: keyof BillingDetails, value: string) => void;
};

export default function CustomerInfo({
  values,
  onChange,
}: CustomerInfoProps) {
  const { lang } = useLanguageStore();

  return (
    <div className="bg-[#fcfafa] rounded-[24px] shadow-sm p-8">

      <h2 className="text-2xl font-bold text-[#0f172a] mb-6">
        {lang === "ar"
          ? "معلومات العميل"
          : "Customer Information"}
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          value={values.fullName}
          onChange={(event) => onChange("fullName", event.target.value)}
          placeholder={
            lang === "ar"
              ? "الاسم الكامل"
              : "Full Name"
          }
          className="w-full border border-[#e5e7eb] rounded-2xl p-4"
        />

        <input
          type="text"
          value={values.city}
          onChange={(event) => onChange("city", event.target.value)}
          placeholder={
            lang === "ar"
              ? "المدينة"
              : "City"
          }
          className="w-full border border-[#e5e7eb] rounded-2xl p-4"
        />

        <input
          type="tel"
          value={values.phone}
          onChange={(event) => onChange("phone", event.target.value)}
          placeholder={
            lang === "ar"
              ? "رقم الهاتف"
              : "Phone Number"
          }
          className="w-full border border-[#e5e7eb] rounded-2xl p-4"
        />

        <input
          type="email"
          value={values.email || ""}
          onChange={(event) => onChange("email", event.target.value)}
          placeholder={
            lang === "ar"
              ? "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ"
              : "Email"
          }
          className="w-full border border-[#e5e7eb] rounded-2xl p-4"
        />

        <textarea
          rows={5}
          value={values.address}
          onChange={(event) => onChange("address", event.target.value)}
          placeholder={
            lang === "ar"
              ? "العنوان التفصيلي"
              : "Detailed Address"
          }
          className="w-full border border-[#e5e7eb] rounded-2xl p-4"
        />

        <textarea
          rows={4}
          value={values.notes || ""}
          onChange={(event) => onChange("notes", event.target.value)}
          placeholder={
            lang === "ar"
              ? "Ù…Ù„Ø§Ø­Ø¸Ø§Øª"
              : "Notes"
          }
          className="w-full border border-[#e5e7eb] rounded-2xl p-4"
        />

      </div>
    </div>
  );
}
