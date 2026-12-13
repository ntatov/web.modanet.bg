import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { BASE_URL, enabledLocales, routing } from "@/i18n/routing";
import { baseProducts, getAvailability } from "@/lib/catalog";
import { hreflang } from "@/lib/seo";
import { blogLocales, getAllPosts } from "@/lib/blog";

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

  // Блог: списъкът само на езиците с публикувани статии; статиите само с published: true.
  const blogLangs = blogLocales();
  if (blogLangs.length) routes.push({ href: "/blog", locales: blogLangs });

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
  for (const p of getAllPosts()) {
    const slugs = { ...p.alternates, [p.lang]: p.slug } as Record<string, string>;
    const postUrl = (l: string) =>
      url(l as (typeof enabledLocales)[number], { pathname: "/blog/[slug]", params: { slug: slugs[l] } });
    const languages = Object.fromEntries(Object.keys(slugs).map((l) => [hreflang[l as keyof typeof hreflang], postUrl(l)]));
    out.push({
      url: postUrl(p.lang),
      alternates: { languages },
      ...(p.updated || p.date ? { lastModified: p.updated ?? p.date } : {}),
    });
  }
  return out;
}
