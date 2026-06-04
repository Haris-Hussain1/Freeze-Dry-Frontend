"use client";

import { useEffect } from "react";
import { useLanguageStore } from "@/store/languageStore";

export const useInitLanguage = () => {
  const setLang = useLanguageStore((state) => state.setLang);

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") as "en" | "ar";

    if (savedLang) {
      setLang(savedLang);
    }
  }, []);
};