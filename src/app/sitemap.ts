import type { MetadataRoute } from "next";
import { machineDetails } from "@/data/machines";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://modanet.bg";
  return [
    { url: base },
    { url: `${base}/machines` },
    ...Object.keys(machineDetails).map((slug) => ({
      url: `${base}/machines/${slug}`,
    })),
  ];
}
