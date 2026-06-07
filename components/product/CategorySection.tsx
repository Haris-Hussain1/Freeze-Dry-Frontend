"use client";

import ProductCard from "./ProductCard";
import { Product } from "@/types/product";

type Props = {
  title: string;
  products: Product[];
};

export default function CategorySection({
  title,
  products,
}: Props) {
  if (products.length === 0) return null;

  return (
    <section className="mb-16">
      <h2 className="text-[48px] max-[640px]:text-3xl font-bold text-[#0f172a] mb-8">
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
