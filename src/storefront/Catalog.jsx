"use client";

import { useEffect, useMemo, useState } from "react";

import { getCategories, getProducts } from "../api/woocommerce";
import CategorySection from "../components/CategorySection";

const CATEGORIES = [
  { slug: "gift-sets", name: "Gift Sets" },
  { slug: "freeze-dried-candy", name: "Freeze Dried Candy" },
  { slug: "chocolate-items", name: "Chocolate Items" },
  { slug: "fruit-based-snacks", name: "Fruit Based Snacks" },
];

function byCategorySlug(product, slug) {
  return (product?.categories || []).some((category) => category?.slug === slug);
}

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [wooCategories, setWooCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError("");

        const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        if (isMounted) {
          setProducts(productData);
          setWooCategories(categoryData);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading products."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const groupedCategories = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        ...category,
        image:
          wooCategories.find((wooCategory) => wooCategory?.slug === category.slug)
            ?.image?.src || "",
        products: products.filter((product) =>
          byCategorySlug(product, category.slug)
        ),
      })),
    [products, wooCategories]
  );

  return (
    <div className="storefront-page">
      <main className="catalog-page">
        <section className="catalog-heading">
          <p className="section-eyebrow">Catalog</p>
          <h1>Shop Freeze Dry</h1>
        </section>

        {isLoading && (
          <section className="storefront-status">
            <div className="loading-spinner" />
            <p>Loading products...</p>
          </section>
        )}

        {!isLoading && error && (
          <section className="storefront-status error-state">
            <h2>Products could not be loaded</h2>
            <p>{error}</p>
          </section>
        )}

        {!isLoading && !error && products.length === 0 && (
          <section className="storefront-status">
            <p>No products are available right now.</p>
          </section>
        )}

        {!isLoading &&
          !error &&
          groupedCategories.map((category) => (
            <CategorySection
              key={category.slug}
              id={category.slug}
              title={category.name}
              slug={category.slug}
              categoryImage={category.image}
              products={category.products}
            />
          ))}
      </main>
    </div>
  );
}
