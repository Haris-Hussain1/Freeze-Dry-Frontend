import { useState } from "react";
import Link from "next/link";
import { useLanguageStore } from "@/store/languageStore";
import { labels } from "@/lib/i18nLabels";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'%3E%3Crect width='800' height='800' fill='%23f3f4f6'/%3E%3Cpath d='M196 508l122-142 83 95 60-70 143 117H196z' fill='%23d1d5db'/%3E%3Ccircle cx='538' cy='280' r='58' fill='%23cbd5e1'/%3E%3Ctext x='400' y='642' text-anchor='middle' font-family='Arial,sans-serif' font-size='42' font-weight='700' fill='%2364748b'%3EFreeze Dry%3C/text%3E%3C/svg%3E";

function getProductImage(product) {
  return product?.images?.[0]?.src || FALLBACK_IMAGE;
}

function getProductPrice(product) {
  return product?.price || product?.sale_price || product?.regular_price || "";
}

function getProductSlug(product) {
  return product?.slug || String(product?.id || "");
}

export default function ProductCard({ product }) {
  const { lang } = useLanguageStore();
  const [imageSrc, setImageSrc] = useState(getProductImage(product));
  const price = getProductPrice(product);
  const productName = product?.name || "Untitled product";
  const t = labels[lang];
  const productUrl = product?.id
    ? `/product/${encodeURIComponent(getProductSlug(product))}`
    : "/product";

  return (
    <article className="product-card">
      <Link href={productUrl}>
        <div className="product-card-media">
          <img
            src={imageSrc}
            alt={product?.images?.[0]?.alt || productName}
            loading="lazy"
            onError={() => setImageSrc(FALLBACK_IMAGE)}
          />
        </div>

        <div className="product-card-body">
          <h3>{productName}</h3>
          <div className="product-card-footer">
            <span className="product-price">
              {price ? `$${price}` : "Price unavailable"}
            </span>
            <span className="product-link">{t.productDetails}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
