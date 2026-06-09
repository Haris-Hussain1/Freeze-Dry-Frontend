import { NextRequest, NextResponse } from "next/server";

const WOO_CATEGORIES_URL =
  "https://freezdry.net/wp-json/wc/v3/products/categories";

export async function GET(req: NextRequest) {
  const url = new URL(WOO_CATEGORIES_URL);
  const hasConsumerKey = process.env.WC_CONSUMER_KEY !== undefined;
  const hasConsumerSecret = process.env.WC_CONSUMER_SECRET !== undefined;

  req.nextUrl.searchParams.forEach((value, key) => {
    url.searchParams.append(key, value);
  });

  url.searchParams.set("consumer_key", process.env.WC_CONSUMER_KEY || "");
  url.searchParams.set(
    "consumer_secret",
    process.env.WC_CONSUMER_SECRET || ""
  );

  const safeUrl = new URL(url.toString());
  safeUrl.searchParams.set(
    "consumer_key",
    hasConsumerKey ? "[redacted]" : "[undefined]"
  );
  safeUrl.searchParams.set(
    "consumer_secret",
    hasConsumerSecret ? "[redacted]" : "[undefined]"
  );

  console.log("[categories] WooCommerce URL:", safeUrl.toString());
  console.log("[categories] Env present:", {
    WC_CONSUMER_KEY: hasConsumerKey,
    WC_CONSUMER_SECRET: hasConsumerSecret,
  });

  const response = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
    },
  });

  console.log("[categories] WooCommerce response status:", response.status);

  const data = await response.json();

  if (!response.ok) {
    console.error("[categories] WooCommerce error body:", data);
  }

  return NextResponse.json(data, { status: response.status });
}
