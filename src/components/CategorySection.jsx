import { useMemo } from "react";

import ProductCard from "./ProductCard";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%23f3f4f6'/%3E%3Cpath d='M152 334l124-132 86 92 58-62 228 102H152z' fill='%23d1d5db'/%3E%3Ccircle cx='584' cy='158' r='46' fill='%23cbd5e1'/%3E%3C/svg%3E";

function getCategoryThumbnail(products, categorySlug, fallbackImage) {
  const categoryWithImage = products
    .flatMap((product) => product?.categories || [])
    .find(
      (category) =>
        category?.slug === categorySlug &&
        (category?.thumbnail?.src || category?.image?.src)
    );

  return (
    categoryWithImage?.thumbnail?.src ||
    categoryWithImage?.image?.src ||
    fallbackImage
  );
}

export default function CategorySection({
  id,
  title,
  slug,
  products = [],
  categoryImage,
  fallbackImage = FALLBACK_IMAGE,
}) {
  const thumbnail = useMemo(
    () => categoryImage || getCategoryThumbnail(products, slug, fallbackImage),
    [categoryImage, products, slug, fallbackImage]
  );

  return (
    <section id={id} className="category-section">
      <div className="category-section-header">
        <div className="category-thumbnail">
          <img
            src={thumbnail}
            alt={`${title} category`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />
        </div>
        <div>
          <p className="section-eyebrow">Shop by category</p>
          <h2>{title}</h2>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">No products available in this category.</div>
      )}
    </section>
  );
}
