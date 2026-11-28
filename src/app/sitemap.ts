import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { BASE_URL, enabledLocales, routing } from "@/i18n/routing";
import { baseProducts, getAvailability } from "@/lib/catalog";
import { hreflang } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const availability = await getAvailability();
  const url = (locale: (typeof enabledLocales)[number], href: Parameters<typeof getPathname>[0]["href"]) =>
    BASE_URL + getPathname({ locale, href });

  const routes: { href: Parameters<typeof getPathname>[0]["href"]; locales: readonly string[] }[] = [
    { href: "/", locales: routing.locales },
    { href: "/machines", locales: routing.locales },
    ...baseProducts.map((p) => ({
      href: { pathname: "/machines/[slug]", params: { slug: p.slug } } as const,
      locales: availability[p.slug] ?? [],
    })),
  ];

  const out: Entry[] = [];
  for (const r of routes) {
    const locs = routing.locales.filter((l) => r.locales.includes(l));
    const languages: Record<string, string> = Object.fromEntries(
      locs.map((l) => [hreflang[l], url(l, r.href)]),
    );
    for (const l of locs) {
      out.push({ url: url(l, r.href), alternates: { languages } });
    }
  }
  return out;
}
