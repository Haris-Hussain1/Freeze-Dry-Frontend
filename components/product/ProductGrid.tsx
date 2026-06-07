"use client";

import { useEffect, useMemo, useState } from "react";

import SearchBar from "./SearchBar";
import CategorySection from "./CategorySection";

import { getProducts, type WooProduct } from "@/services/productService";

export default function ProductGrid() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<WooProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadProducts = async () => {
      try {
        const data = await getProducts({ per_page: 100, status: "publish" });

        if (mounted) {
          setProducts(data);
        }
      } catch {
        if (mounted) {
          setProducts([]);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      mounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) =>
      product.name.toLowerCase().includes(query)
    );
  }, [products, search]);

  const groupedProducts = useMemo(() => {
    const groups = new Map<string, WooProduct[]>();

    filteredProducts.forEach((product) => {
      const category = product.categories?.[0]?.name || "Products";
      const current = groups.get(category) || [];
      groups.set(category, [...current, product]);
    });

    return Array.from(groups.entries()).map(([title, categoryProducts]) => ({
      title,
      products: categoryProducts,
    }));
  }, [filteredProducts]);

  const showEmptyState = !isLoading && filteredProducts.length === 0;
  const hasProducts = products.length > 0;

  return (
    <section className="px-6 py-16">

      {(isLoading || hasProducts) && (
        <SearchBar
          value={search}
          onChange={setSearch}
        />
      )}

      {isLoading && (
        <p className="text-center text-[16px] text-[#9ca3af]">
          Loading products...
        </p>
      )}

      {showEmptyState && (
        <p className="text-center text-[16px] text-[#9ca3af]">
          No products available
        </p>
      )}

      {!isLoading && groupedProducts.map((group) => (
        <CategorySection
          key={group.title}
          title={group.title}
          products={group.products}
        />
      ))}
    </section>
  );
}
