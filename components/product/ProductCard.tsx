"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useLanguageStore } from "@/store/languageStore";
import { labels } from "@/lib/i18nLabels";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'%3E%3Crect width='800' height='800' fill='%23f3f4f6'/%3E%3Cpath d='M196 508l122-142 83 95 60-70 143 117H196z' fill='%23d1d5db'/%3E%3Ccircle cx='538' cy='280' r='58' fill='%23cbd5e1'/%3E%3Ctext x='400' y='642' text-anchor='middle' font-family='Arial,sans-serif' font-size='42' font-weight='700' fill='%2364748b'%3EFreeze Dry%3C/text%3E%3C/svg%3E";

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addToCart);
  const { lang } = useLanguageStore();
  const t = labels[lang];
  const [fav, setFav] = useState(false);
  const productImage = product.images?.[0]?.src || FALLBACK_IMAGE;
  const [imageSrc, setImageSrc] = useState(productImage);
  const productCategory = product.categories?.[0]?.name;
  const price = Number(product.price || product.sale_price || product.regular_price || 0);
  const productPath = `/product/${encodeURIComponent(product.slug || String(product.id))}`;

  const openProduct = () => {
    router.push(productPath);
  };

  return (
    <div
      className="group bg-[#fcfafa] rounded-[24px] shadow-md overflow-hidden hover:shadow-xl transition duration-300 relative cursor-pointer"
      onClick={openProduct}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          openProduct();
        }
      }}
      role="link"
      tabIndex={0}
    >

      {/* IMAGE SECTION */}
      <div className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={product.images?.[0]?.alt || product.name}
            className="w-full h-44 object-cover group-hover:scale-110 transition duration-500"
            onError={() => setImageSrc(FALLBACK_IMAGE)}
          />

          {/* BADGE */}
          {productCategory && (
            <span className="absolute top-3 start-3 bg-[#d4af37] text-[#0f172a] text-xs px-3 py-1 rounded-full font-bold">
              {productCategory}
            </span>
          )}

          {/* FAVORITE ICON */}
          <button
            onClick={(event) => {
              event.stopPropagation();
              setFav(!fav);
            }}
            className="absolute top-3 end-3 bg-[#fcfafa]/80 backdrop-blur p-2 rounded-full shadow text-[#0f172a]"
            aria-label={lang === "ar" ? "تبديل المفضلة" : "Toggle favorite"}
          >
            {fav ? "♥" : "♡"}
          </button>
      </div>

      {/* CONTENT */}
      <div className="p-4">

        <h3 className="font-semibold text-[#0f172a] text-[18px]">
          {product.name}
        </h3>

        <p className="text-[#9ca3af] text-[16px] mt-1">
          {lang === "ar" ? "منتج فاخر من متجرنا" : "Premium Freeze-Dried Candy"}
        </p>

        {/* PRICE */}
        <div className="mt-3 flex items-center justify-between gap-3">

          <span className="text-[#0f172a] font-bold text-[18px]">
            {lang === "ar" ? "ر.س" : "SAR"} {price}
          </span>

          <button
            onClick={(event) => {
              event.stopPropagation();
              addToCart({
                ...product,
                price,
                image: product.images?.[0]?.src || FALLBACK_IMAGE,
                quantity: 1,
                totalPrice: price,
              });
            }}
            className="bg-[#0f172a] text-[#fcfafa] px-4 py-2 rounded-2xl text-sm hover:opacity-90 transition"
          >
            {t.addToCart}
          </button>

        </div>
      </div>
    </div>
  );
}
