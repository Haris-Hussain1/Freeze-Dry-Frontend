"use client";

import { useLanguageStore } from "@/store/languageStore";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({
  value,
  onChange,
}: Props) {
  const { lang } = useLanguageStore();

  return (
    <div className="max-w-3xl mx-auto mb-12">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          lang === "ar"
            ? "ابحث عن منتج"
            : "Search Product..."
        }
        className="w-full border border-[#e5e7eb] rounded-2xl px-5 py-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
      />
    </div>
  );
}
