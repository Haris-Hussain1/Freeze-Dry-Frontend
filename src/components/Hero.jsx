import { useState } from "react";

const heroImage = "/hero/hero-banner.png";
const placeholder =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900'%3E%3Crect width='1600' height='900' fill='%23111827'/%3E%3Cpath d='M0 650c240-120 438-134 594-42 178 105 363 113 555 24 158-74 309-73 451 4v264H0z' fill='%230f766e' opacity='.65'/%3E%3C/svg%3E";

export default function Hero() {
  const [heroSrc, setHeroSrc] = useState(heroImage);

  return (
    <section className="storefront-hero">
      <img
        className="storefront-hero-image"
        src={heroSrc}
        alt="Freeze dried candy storefront banner"
        onError={() => setHeroSrc(placeholder)}
      />
    </section>
  );
}
