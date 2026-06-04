"use client";

import { useCartStore } from "@/store/cartStore";

export default function CartDrawer({ open, setOpen }: any) {
  const { items, removeFromCart } = useCartStore();

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {/* BACKDROP */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-[360px] bg-white shadow-2xl z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >

        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold text-[#0A1633]">
            Your Cart
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="text-gray-500"
          >
            ✕
          </button>
        </div>

        {/* ITEMS */}
        <div className="p-4 space-y-4 overflow-y-auto h-[70%]">

          {items.length === 0 && (
            <p className="text-center text-gray-400">
              Cart is empty
            </p>
          )}

          {items.map((item: any, index: number) => (
            <div
              key={index}
              className="flex items-center justify-between border-b pb-3"
            >

              <div>
                <p className="font-semibold text-[#111827]">
                  {item.name}
                </p>

                <p className="text-sm text-gray-500">
                  ₪ {item.price}
                </p>
              </div>

              {/* REMOVE */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm"
              >
                Remove
              </button>

            </div>
          ))}
        </div>

        {/* TOTAL SECTION */}
        <div className="absolute bottom-0 w-full p-4 border-t bg-white">

          <div className="flex justify-between mb-4">
            <span className="font-bold text-[#0A1633]">
              Total
            </span>

            <span className="font-bold text-[#FFD54A]">
              ₪ {total}
            </span>
          </div>

          <button className="w-full bg-[#0A1633] text-white py-3 rounded-xl hover:bg-[#111827] transition">
            Checkout
          </button>

        </div>

      </div>
    </>
  );
}