"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";

export default function FloatingCTA() {
  const router = useRouter();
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
    <button
      onClick={() => router.push("/order")}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-[16px] font-bold text-[#fcfafa] shadow-lg transition hover:opacity-90 max-[480px]:right-4 max-[480px]:bottom-4 max-[480px]:px-4"
    >
      <span aria-hidden="true">🛒</span>
      <span aria-hidden="true">🛍️</span>
      <span>Make Your Order</span>
      {mounted && totalItems > 0 && (
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#d4af37] px-2 text-sm font-bold text-[#fcfafa]">
          {totalItems}
        </span>
      )}
    </button>
  );
}
