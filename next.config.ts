import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { enabledLocales, machines } from "./src/i18n/routing";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["geoip-country"],
  // Преведените сегменти (/bg/mashini → /bg/machines) се пренаписват тук, а не в proxy:
  // зад reverse proxy вътрешното пренаписване от proxy се опитваше да ползва HTTPS.
  // blog.modanet.bg → modanet.bg/bg/blog (301). Поддомейнът трябва да сочи към същото приложение
  // в DSM Reverse Proxy (с предадено Host), иначе пренасочването се прави там.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "blog.modanet.bg" }],
        destination: "https://modanet.bg/bg/blog",
        statusCode: 301,
      },
    ];
  },
  async rewrites() {
    return enabledLocales
      .filter((l) => machines[l] !== "machines")
      .flatMap((l) => [
        { source: `/${l}/${machines[l]}`, destination: `/${l}/machines` },
        { source: `/${l}/${machines[l]}/:slug`, destination: `/${l}/machines/:slug` },
      ]);
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
