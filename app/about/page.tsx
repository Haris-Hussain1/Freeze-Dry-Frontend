export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fcfafa] px-6 py-16">
      <section className="mx-auto max-w-4xl">
        <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#0f766e]">
          About Us
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-[#0f172a] max-[640px]:text-3xl">
          About Us
        </h1>

        <div className="mt-10 grid gap-6">
          <section className="rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0f172a]">
              Our Story & Vision
            </h2>
            <p className="mt-4 leading-8 text-[#4b5563]">
              Welcome to Freeze Dry, your premier destination for the finest
              freeze-dried sweets and snacks. We pride ourselves on offering a
              unique taste experience that combines high quality and innovation,
              using the latest technologies to ensure flavor and nutritional
              value are preserved.
            </p>
          </section>

          <section className="rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0f172a]">
              Our Mission
            </h2>
            <p className="mt-4 leading-8 text-[#4b5563]">
              Our mission is to brighten your day through our distinguished
              products that meet the expectations of those seeking excellence.
              We believe that quality is non-negotiable, which is why we select
              our ingredients with utmost care.
            </p>
          </section>

          <section className="rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0f172a]">
              Quality First
            </h2>
            <p className="mt-4 leading-8 text-[#4b5563]">
              We commit to the highest quality standards in every piece we
              produce.
            </p>
          </section>

          <section className="rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0f172a]">
              Continuous Innovation
            </h2>
            <p className="mt-4 leading-8 text-[#4b5563]">
              We always look for new and innovative ways to deliver amazing
              flavors.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
