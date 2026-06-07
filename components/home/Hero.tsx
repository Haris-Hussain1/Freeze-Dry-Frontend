import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-[#fcfafa]">
      <Image
        src="/hero/hero-banner.png"
        alt="Freeze Dry"
        width={1920}
        height={900}
        priority
        className="h-auto w-full object-cover"
      />
    </section>
  );
}
