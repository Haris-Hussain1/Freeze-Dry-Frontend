"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M6 6h15l-2 8H8L6 6Z" />
      <path d="M6 6 5 3H2" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

export default function CartButton() {
  const cartItems = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const totalItems = mounted
    ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <button className="fixed right-6 top-6 z-50 flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-3 text-[16px] font-bold text-[#fcfafa] shadow-lg transition hover:opacity-90">

      <CartIcon />
      <span>Cart</span>

      {mounted && totalItems > 0 && (
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#d4af37] px-2 text-sm font-bold text-[#fcfafa]">
          {totalItems}
        </span>
      )}

    </button>
  );
}
