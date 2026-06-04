"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useLanguageStore } from "@/store/languageStore";
import { useInitLanguage } from "@/hooks/useInitLanguage";
import { setDirection } from "@/lib/rtl";

import CartDrawer from "./CartDrawer";

export default function Header() {
  const items = useCartStore((state) => state.items);
  const { lang, setLang } = useLanguageStore();

  const [open, setOpen] = useState(false);

  // initialize saved language from localStorage
  useInitLanguage();

  // apply RTL/LTR direction on language change
  useEffect(() => {
    setDirection(lang);
  }, [lang]);

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 bg-white shadow-md flex items-center justify-between px-6 py-4 z-50">

        {/* CART */}
        <button
          onClick={() => setOpen(true)}
          className="text-sm font-semibold text-[#0A1633]"
        >
          {lang === "ar" ? "السلة" : "Cart"} ({items.length})
        </button>

        {/* LOGO */}
        <div className="text-xl font-bold text-[#0A1633] tracking-wide">
          FREEZE DRY
        </div>

        {/* NAVIGATION */}
        <div className="flex items-center gap-4">

          <button className="text-sm text-gray-700 hover:text-[#0A1633]">
            {lang === "ar" ? "الرئيسية" : "Home"}
          </button>

          <button className="text-sm text-gray-700 hover:text-[#0A1633]">
            {lang === "ar" ? "المنتجات" : "Catalog"}
          </button>

          <button className="text-sm text-gray-700 hover:text-[#0A1633]">
            {lang === "ar" ? "من نحن" : "Who We Are"}
          </button>

          {/* LANGUAGE SWITCH */}
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="bg-[#FFD54A] px-3 py-1 rounded-md text-sm font-bold text-black"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>

        </div>
      </header>

      {/* CART DRAWER */}
      <CartDrawer open={open} setOpen={setOpen} />
    </>
  );
}