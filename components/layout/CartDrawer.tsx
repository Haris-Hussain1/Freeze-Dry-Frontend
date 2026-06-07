"use client";

import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useLanguageStore } from "@/store/languageStore";
import { labels } from "@/lib/i18nLabels";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'%3E%3Crect width='800' height='800' fill='%23f3f4f6'/%3E%3Cpath d='M196 508l122-142 83 95 60-70 143 117H196z' fill='%23d1d5db'/%3E%3Ccircle cx='538' cy='280' r='58' fill='%23cbd5e1'/%3E%3Ctext x='400' y='642' text-anchor='middle' font-family='Arial,sans-serif' font-size='42' font-weight='700' fill='%2364748b'%3EFreeze Dry%3C/text%3E%3C/svg%3E";

type CartDrawerProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export default function CartDrawer({ open, setOpen }: CartDrawerProps) {
  const router = useRouter();
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCartStore();
  const { lang } = useLanguageStore();

  const t = labels[lang];
  const total = getTotalPrice();
  const drawerSide = lang === "ar" ? "left-0" : "right-0";
  const drawerClosed = lang === "ar" ? "-translate-x-full" : "translate-x-full";
  const currency = "SAR";

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-[#0f172a]/40 z-40"
        />
      )}

      <div
        className={`fixed top-0 ${drawerSide} h-full w-[360px] max-w-[100vw] bg-[#fcfafa] shadow-2xl z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : drawerClosed}`}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#e5e7eb]">
          <h2 className="text-lg font-bold text-[#0f172a]">{t.cart}</h2>

          <button
            onClick={() => setOpen(false)}
            className="text-[#9ca3af]"
            aria-label="Close cart"
          >
            x
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto h-[70%]">
          {items.length === 0 && (
            <p className="text-center text-[#9ca3af]">
              {lang === "ar" ? "السلة فارغة" : "Cart is empty"}
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 border-b border-[#e5e7eb] pb-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image || item.images?.[0]?.src || FALLBACK_IMAGE}
                alt={item.name || "Product image"}
                className="h-14 w-14 shrink-0 rounded-xl object-cover"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
              />

              <div className="min-w-0">
                <p className="font-semibold text-[#0f172a] truncate">
                  {item.name || item.nameEn || item.nameAr}
                </p>

                <p className="text-sm text-[#9ca3af]">
                  {currency} {item.price} x {item.quantity}
                </p>

                <p className="text-sm font-semibold text-[#0f172a]">
                  {currency} {Number(item.price) * item.quantity}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="text-[#9ca3af] text-sm"
                >
                  -
                </button>

                <span className="text-sm text-[#0f172a]">{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="text-[#9ca3af] text-sm"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-[#9ca3af] hover:text-[#0f172a] text-sm"
              >
                {lang === "ar" ? "إزالة" : "Remove"}
              </button>
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 w-full p-4 border-t border-[#e5e7eb] bg-[#fcfafa]">
          <div className="flex justify-between mb-4">
            <span className="font-bold text-[#0f172a]">{t.total}</span>

            <span className="font-bold text-[#d4af37]">
              {currency} {total}
            </span>
          </div>

          <button
            onClick={() => router.push("/order")}
            className="w-full bg-[#0f172a] text-[#fcfafa] py-3 rounded-full hover:opacity-90 transition"
          >
            {t.checkout}
          </button>
        </div>
      </div>
    </>
  );
}
