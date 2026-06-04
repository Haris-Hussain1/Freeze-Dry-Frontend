"use client";

import { useCartStore } from "@/store/cartStore";
import { useLanguageStore } from "@/store/languageStore";

export default function OrderSummary() {
  const items = useCartStore((state) => state.items);

  const { lang } = useLanguageStore();

  const total = items.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="bg-white rounded-3xl shadow-sm p-8">

      <h2 className="text-2xl font-bold text-[#0A1633] mb-6">
        {lang === "ar"
          ? "ملخص الطلب"
          : "Order Summary"}
      </h2>

      <div className="space-y-4">

        {items.length === 0 && (
          <p className="text-gray-500">
            {lang === "ar"
              ? "لا توجد منتجات"
              : "No products selected"}
          </p>
        )}

        {items.map((item: any) => (
          <div
            key={item.id}
            className="flex justify-between border-b pb-3"
          >
            <span>
              {lang === "ar"
                ? item.nameAr || item.name
                : item.nameEn || item.name}
            </span>

            <span>
              ₪ {item.price}
            </span>
          </div>
        ))}

      </div>

      <div className="mt-8 border-t pt-4">

        <div className="flex justify-between mb-3">
          <span>
            {lang === "ar"
              ? "عدد المنتجات"
              : "Products"}
          </span>

          <span>{items.length}</span>
        </div>

        <div className="flex justify-between font-bold text-lg">
          <span>
            {lang === "ar"
              ? "الإجمالي"
              : "Total"}
          </span>

          <span className="text-[#0A1633]">
            ₪ {total}
          </span>
        </div>

      </div>

      <button className="mt-8 w-full bg-[#0A1633] text-white py-4 rounded-2xl font-semibold hover:opacity-90 transition">
        {lang === "ar"
          ? "إرسال الطلب"
          : "Submit Order"}
      </button>

    </div>
  );
}