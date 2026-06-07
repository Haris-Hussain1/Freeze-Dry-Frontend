"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useLanguageStore } from "@/store/languageStore";
import { labels } from "@/lib/i18nLabels";

import { getProducts } from "../api/woocommerce";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'%3E%3Crect width='800' height='800' fill='%23f3f4f6'/%3E%3Cpath d='M196 508l122-142 83 95 60-70 143 117H196z' fill='%23d1d5db'/%3E%3Ccircle cx='538' cy='280' r='58' fill='%23cbd5e1'/%3E%3Ctext x='400' y='642' text-anchor='middle' font-family='Arial,sans-serif' font-size='42' font-weight='700' fill='%2364748b'%3EFreeze Dry%3C/text%3E%3C/svg%3E";

function getPrice(product) {
  return product?.price || product?.sale_price || product?.regular_price || "";
}

function normalizeCartProduct(product) {
  const price = getPrice(product);
  const image = product?.images?.[0]?.src || FALLBACK_IMAGE;
  const quantity = 1;
  const unitPrice = Number(price || 0);

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: unitPrice,
    image,
    images: product.images,
    quantity,
    totalPrice: unitPrice * quantity,
    category: product?.categories?.[0]?.name || "",
    categories: product.categories,
  };
}

export default function ProductDetails({ slug }) {
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addToCart);
  const { lang } = useLanguageStore();
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");
  const [products, setProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProduct() {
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
              : "Something went wrong while loading the product."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, []);

  const product = useMemo(
    () =>
      products.find((item) =>
        slug
          ? item?.slug === slug || String(item?.id) === String(slug)
          : String(item?.id) === String(productId)
      ),
    [products, productId, slug]
  );

  const gallery = useMemo(() => {
    const images = product?.images?.map((image) => image?.src).filter(Boolean);
    return images?.length ? images : [FALLBACK_IMAGE];
  }, [product]);
  const activeImage = selectedImage || gallery[0] || FALLBACK_IMAGE;

  if (isLoading) {
    return (
      <main className="storefront-page product-detail-page">
        <section className="storefront-status">
          <div className="loading-spinner" />
          <p>Loading product...</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="storefront-page product-detail-page">
        <section className="storefront-status error-state">
          <h2>Product could not be loaded</h2>
          <p>{error}</p>
        </section>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="storefront-page product-detail-page">
        <section className="storefront-status">
          <p>Product not found.</p>
        </section>
      </main>
    );
  }

  const categoryName = product?.categories?.[0]?.name || "Uncategorized";
  const price = getPrice(product);
  const cartProduct = normalizeCartProduct(product);
  const t = labels[lang];

  const handleAddToCart = () => {
    addToCart(cartProduct);
  };

  const handleOrderNow = () => {
    addToCart(cartProduct);
    router.push("/order");
  };

  return (
    <main className="storefront-page product-detail-page">
      <section className="product-detail-shell">
        <div className="product-gallery">
          <div className="product-main-image">
            <img
              src={activeImage}
              alt={product?.name || "Product image"}
              onError={(event) => {
                event.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>

          {gallery.length > 1 && (
            <div className="product-thumbnails" aria-label="Product gallery">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  className={image === activeImage ? "active" : ""}
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image}
                    alt={`${product.name} image ${index + 1}`}
                    onError={(event) => {
                      event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <article className="product-detail-content">
          <p className="section-eyebrow">{categoryName}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-price">
            {price ? `$${price}` : "Price unavailable"}
          </p>
          <div
            className="product-detail-description"
            dangerouslySetInnerHTML={{
              __html:
                product.description ||
                product.short_description ||
                "Product details are coming soon.",
            }}
          />
          <div className="product-action-row">
            <button
              type="button"
              onClick={handleAddToCart}
              className="product-add-button"
            >
              {t.addToCart}
            </button>

            <button
              type="button"
              onClick={handleOrderNow}
              className="product-order-button"
            >
              {t.orderNow}
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}
