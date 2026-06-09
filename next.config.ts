import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
       {
    protocol: "https",
    hostname: "freezdry.net"
      },
      {
        protocol: "https",
        hostname: "mediumblue-whale-186885.hostingersite.com"
      }
    ]
  }
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);