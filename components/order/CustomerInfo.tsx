"use client";

import { useLanguageStore } from "@/store/languageStore";

export default function CustomerInfo() {
  const { lang } = useLanguageStore();

  return (
    <div className="bg-white rounded-3xl shadow-sm p-8">

      <h2 className="text-2xl font-bold text-[#0A1633] mb-6">
        {lang === "ar"
          ? "معلومات العميل"
          : "Customer Information"}
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          placeholder={
            lang === "ar"
              ? "الاسم الكامل"
              : "Full Name"
          }
          className="w-full border rounded-xl p-4"
        />

        <input
          type="text"
          placeholder={
            lang === "ar"
              ? "المدينة"
              : "City"
          }
          className="w-full border rounded-xl p-4"
        />

        <input
          type="tel"
          placeholder={
            lang === "ar"
              ? "رقم الهاتف"
              : "Phone Number"
          }
          className="w-full border rounded-xl p-4"
        />

        <textarea
          rows={5}
          placeholder={
            lang === "ar"
              ? "العنوان التفصيلي"
              : "Detailed Address"
          }
          className="w-full border rounded-xl p-4"
        />

      </div>
    </div>
  );
}