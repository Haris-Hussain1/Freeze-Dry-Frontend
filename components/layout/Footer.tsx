import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#e5e7eb] bg-[#0f172a] px-6 py-12 text-[#fcfafa]">
      <div className="mx-auto grid max-w-6xl grid-cols-[1.3fr_1fr_1fr] gap-10 max-[800px]:grid-cols-1">
        <section>
          <div className="flex items-center gap-3">
            <Image
              src="/logo/logo.png"
              alt="Freeze Dry"
              width={88}
              height={44}
              className="h-11 w-auto rounded bg-white object-contain p-1"
            />
            <h2 className="text-xl font-extrabold">Freeze Dry</h2>
          </div>
          <p className="mt-5 max-w-md leading-7 text-[#d1d5db]">
            Welcome to Freeze Dry, your premier destination for the finest
            freeze-dried sweets and snacks.
          </p>
        </section>

        <section>
          <h3 className="text-base font-extrabold">Contact Info</h3>
          <ul className="mt-5 space-y-3 text-[#d1d5db]">
            <li>00970593858678</li>
            <li>
              <a
                className="transition hover:text-[#d4af37]"
                href="mailto:info@freezdry.net"
              >
                info@freezdry.net
              </a>
            </li>
            <li>Palestine</li>
          </ul>
        </section>

        <section>
          <h3 className="text-base font-extrabold">Quick Links</h3>
          <nav
            className="mt-5 flex flex-col gap-3 text-[#d1d5db]"
            aria-label="Footer navigation"
          >
            <Link className="transition hover:text-[#d4af37]" href="/">
              Home
            </Link>
            <Link className="transition hover:text-[#d4af37]" href="/catalog">
              Catalog
            </Link>
            <Link
              className="transition hover:text-[#d4af37]"
              href="/privacy-policy"
            >
              Privacy Policy
            </Link>
          </nav>
        </section>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-sm text-[#d1d5db]">
        All rights reserved © 2026 Freeze Dry.
      </div>
    </footer>
  );
}
