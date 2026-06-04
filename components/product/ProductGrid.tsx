"use client";

import { useState } from "react";

import SearchBar from "./SearchBar";
import CategorySection from "./CategorySection";

import { products } from "@/data/products";
import { categories } from "@/data/categories";

import { useLanguageStore } from "@/store/languageStore";

export default function ProductGrid() {
  const [search, setSearch] = useState("");

  const { lang } = useLanguageStore();

  return (
    <section className="px-6 py-16">

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      {categories.map((category) => {
        const filteredProducts = products.filter((product) => {
          const matchesCategory =
            product.category === category.id;

          const matchesSearch =
            product.nameEn
              .toLowerCase()
              .includes(search.toLowerCase()) ||
            product.nameAr.includes(search);

          return matchesCategory && matchesSearch;
        });

        return (
          <CategorySection
            key={category.id}
            title={
              lang === "ar"
                ? category.nameAr
                : category.nameEn
            }
            products={filteredProducts}
          />
        );
      })}
    </section>
  );
}