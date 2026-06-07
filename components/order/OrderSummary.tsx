"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useLanguageStore } from "@/store/languageStore";
import { labels, type UiLang } from "@/lib/i18nLabels";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'%3E%3Crect width='800' height='800' fill='%23f3f4f6'/%3E%3Cpath d='M196 508l122-142 83 95 60-70 143 117H196z' fill='%23d1d5db'/%3E%3Ccircle cx='538' cy='280' r='58' fill='%23cbd5e1'/%3E%3Ctext x='400' y='642' text-anchor='middle' font-family='Arial,sans-serif' font-size='42' font-weight='700' fill='%2364748b'%3EFreeze Dry%3C/text%3E%3C/svg%3E";

type OrderSummaryProps = {
  isSubmitting?: boolean;
};

export default function OrderSummary({ isSubmitting = false }: OrderSummaryProps) {
  const items = useCartStore((state) => state.items);
  const { lang } = useLanguageStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const activeLang: UiLang = mounted ? lang : "en";
  const t = labels[activeLang];
  const visibleItems = mounted ? items : [];
  const total = visibleItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const totalItems = visibleItems.reduce((sum, item) => sum + item.quantity, 0);
  const currency = "SAR";

  return (
    <div className="bg-[#fcfafa] rounded-[24px] shadow-sm p-8">
      <h2 className="text-2xl font-bold text-[#0f172a] mb-6">
        {activeLang === "ar" ? "ملخص الطلب" : "Order Summary"}
      </h2>

      <div className="space-y-4">
        {visibleItems.length === 0 && (
          <p className="text-[#9ca3af]">
            {activeLang === "ar" ? "لا توجد منتجات" : "No products selected"}
          </p>
        )}

        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 border-b border-[#e5e7eb] pb-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image || item.images?.[0]?.src || FALLBACK_IMAGE}
              alt={item.name || "Product image"}
              className="h-16 w-16 shrink-0 rounded-2xl object-cover"
              onError={(event) => {
                event.currentTarget.src = FALLBACK_IMAGE;
              }}
            />

            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[#0f172a]">
                {item.name || item.nameEn || item.nameAr}
              </p>

              <div className="mt-2 space-y-1 text-sm text-[#6b7280]">
                <div className="flex justify-between gap-4">
                  <span>{t.quantity}</span>
                  <span>{item.quantity}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>{t.price}</span>
                  <span>
                    {currency} {item.price}
                  </span>
                </div>
                <div className="flex justify-between gap-4 font-semibold text-[#0f172a]">
                  <span>{activeLang === "ar" ? "المجموع الفرعي" : "Subtotal"}</span>
                  <span>
                    {currency} {Number(item.price) * item.quantity}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-[#e5e7eb] pt-4">
        <div className="flex justify-between mb-3">
          <span>{activeLang === "ar" ? "عدد المنتجات" : "Products"}</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between font-bold text-lg">
          <span>{t.total}</span>
          <span className="text-[#0f172a]">
            {currency} {total}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || visibleItems.length === 0}
        className="mt-8 w-full bg-[#0f172a] text-[#fcfafa] py-4 rounded-2xl font-semibold hover:opacity-90 transition"
      >
        {isSubmitting
          ? activeLang === "ar"
            ? "جاري الإرسال..."
            : "Submitting..."
          : activeLang === "ar"
            ? "إرسال الطلب"
            : "Submit Order"}
      </button>
    </div>
  );
}
