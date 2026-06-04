"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";

export default function ProductCard({ product }: any) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [fav, setFav] = useState(false);

  return (
    <div className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 relative">

      {/* IMAGE SECTION */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          className="w-full h-44 object-cover group-hover:scale-110 transition duration-500"
        />

        {/* BADGE */}
        <span className="absolute top-3 left-3 bg-[#FFD54A] text-black text-xs px-3 py-1 rounded-full font-bold">
          {product.category}
        </span>

        {/* FAVORITE ICON */}
        <button
          onClick={() => setFav(!fav)}
          className="absolute top-3 right-3 bg-white/80 backdrop-blur p-2 rounded-full shadow"
        >
          {fav ? "❤️" : "🤍"}
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-4">

        <h3 className="font-semibold text-gray-800 text-lg">
          {product.name}
        </h3>

        <p className="text-gray-500 text-sm mt-1">
          Premium Freeze-Dried Candy
        </p>

        {/* PRICE */}
        <div className="mt-3 flex items-center justify-between">

          <span className="text-[#0A1633] font-bold text-lg">
            ₪ {product.price}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="bg-[#0A1633] text-white px-4 py-2 rounded-xl text-sm hover:bg-[#111827] transition"
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}