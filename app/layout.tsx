import "./globals.css";
import "@/src/storefront/Home.css";

import FloatingCTA from "@/components/layout/FloatingCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { NextIntlClientProvider } from "next-intl";
import enMessages from "@/messages/en.json";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <NextIntlClientProvider locale="en" messages={enMessages}>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingCTA />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
