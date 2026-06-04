import { create } from "zustand";

type Lang = "en" | "ar";

type LangState = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

export const useLanguageStore = create<LangState>((set) => ({
  lang: "en",

  setLang: (lang) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", lang);
    }

    set({ lang });
  },
}));