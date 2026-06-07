"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useLanguageStore } from "@/store/languageStore";
import { useInitLanguage } from "@/hooks/useInitLanguage";
import { setDirection } from "@/lib/rtl";
import { labels, type UiLang } from "@/lib/i18nLabels";

import CartDrawer from "./CartDrawer";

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

export default function Header() {
  const { lang, setLang } = useLanguageStore();
  const cartItems = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useInitLanguage();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      setDirection(lang);
    }
  }, [lang, mounted]);

  const activeLang: UiLang = mounted ? lang : "en";
  const t = labels[activeLang];
  const totalItems = mounted
    ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const navItems = [
    { href: "/", label: t.home },
    { href: "/catalog", label: t.catalog },
    { href: "/about", label: t.aboutUs },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-6 bg-[#fcfafa] px-6 py-4 shadow-md max-[900px]:grid-cols-1 max-[900px]:justify-items-center max-[900px]:gap-4 max-[480px]:px-4">
        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-self-start text-[15px] font-bold max-[900px]:justify-self-center max-[480px]:gap-x-3 max-[480px]:text-sm"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[#6b7280] transition hover:text-[#0f172a]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="flex items-center gap-3 justify-self-center">
          <Image
            src="/logo/logo.png"
            alt="Freeze Dry"
            width={96}
            height={48}
            priority
            className="h-12 w-auto object-contain max-[480px]:h-10"
          />
          <span className="text-[18px] font-extrabold text-[#0f172a]">
            Freeze Dry
          </span>
        </Link>

        <div className="flex items-center gap-3 justify-self-end max-[900px]:justify-self-center">
          <button
            onClick={() => {
              if (mounted) {
                setLang(activeLang === "en" ? "ar" : "en");
              }
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-4 py-2 text-[15px] font-bold text-[#0f172a] shadow-sm transition hover:border-[#d4af37] hover:bg-[#fffaf0] max-[480px]:px-3 max-[480px]:text-sm"
            aria-label="Toggle language"
            disabled={!mounted}
          >
            <span aria-hidden="true">{"\u{1F310}"}</span>
            <span>EN | AR</span>
          </button>

          <button
            onClick={() => {
              if (mounted) {
                setOpen(true);
              }
            }}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-4 py-2 text-[15px] font-bold text-[#fcfafa] shadow-sm transition hover:opacity-90 max-[480px]:px-3 max-[480px]:text-sm"
            aria-label="Open cart"
            disabled={!mounted}
          >
            <CartIcon />
            <span>{t.cart}</span>
            {mounted && totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#d4af37] px-2 text-xs font-bold text-[#0f172a]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {mounted && <CartDrawer open={open} setOpen={setOpen} />}
    </>
  );
}
