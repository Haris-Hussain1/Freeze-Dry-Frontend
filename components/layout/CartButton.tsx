"use client";

import { useCartStore } from "@/store/cartStore";

export default function CartButton() {
  const items = useCartStore((state) => state.items);

  return (
    <button className="fixed bottom-6 right-6 bg-[#0A1633] text-white px-5 py-3 rounded-full shadow-lg hover:scale-105 transition flex items-center gap-2 z-50">

      🛒 Cart

      <span className="bg-[#FFD54A] text-black text-sm px-2 py-0.5 rounded-full font-bold">
        {items.length}
      </span>

    </button>
  );
}