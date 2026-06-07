"use client";

import { useEffect, useMemo, useState } from "react";

import { getProducts } from "../api/woocommerce";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";

function newestFirst(a, b) {
  return new Date(b?.date_created || 0) - new Date(a?.date_created || 0);
}

function bestSellingFirst(a, b) {
  return Number(b?.total_sales || 0) - Number(a?.total_sales || 0);
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError("");

        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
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

  const bestSellers = useMemo(
    () => [...products].sort(bestSellingFirst).slice(0, 6),
    [products]
  );

  const newArrivals = useMemo(
    () => [...products].sort(newestFirst).slice(0, 6),
    [products]
  );

  return (
    <div className="storefront-page">
      <Hero />

      <main>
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

        {!isLoading && !error && products.length > 0 && (
          <>
            <section id="best-sellers" className="featured-section">
              <div className="section-heading">
                <p className="section-eyebrow">Customer favorites</p>
                <h2>Best Sellers</h2>
              </div>
              <div className="product-grid">
                {bestSellers.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>

            <section id="new-arrivals" className="featured-section">
              <div className="section-heading">
                <p className="section-eyebrow">Fresh picks</p>
                <h2>New Arrivals</h2>
              </div>
              <div className="product-grid">
                {newArrivals.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
