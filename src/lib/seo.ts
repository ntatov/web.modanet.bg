import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { defaultLocale, type AppLocale } from "@/i18n/routing";

/** hreflang-етикет за всеки език (сръбският е на латиница). */
export const hreflang: Record<AppLocale, string> = {
  bg: "bg", en: "en", ro: "ro", sr: "sr-Latn", mk: "mk", sq: "sq",
};
export const htmlLang = hreflang;
export const ogLocale: Record<AppLocale, string> = {
  bg: "bg_BG", en: "en_US", ro: "ro_RO", sr: "sr_RS", mk: "mk_MK", sq: "sq_AL",
};

type Href = Parameters<typeof getPathname>[0]["href"];

/** canonical за текущия език + hreflang за всички (и x-default → bg). */
export function alternatesFor(
  locale: AppLocale,
  href: Href,
  available: readonly AppLocale[],
): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of available) languages[hreflang[l]] = getPathname({ locale: l, href });
  const x = available.includes(defaultLocale) ? defaultLocale : available[0];
  languages["x-default"] = getPathname({ locale: x, href });
  return { canonical: getPathname({ locale, href }), languages };
}

/**
 * Като alternatesFor, но за страници, чийто slug е различен на всеки език
 * (статии в блога): slugs = език → slug на превода, включително текущия.
 */
export function alternatesForSlugs(
  locale: AppLocale,
  pathname: "/blog/[slug]",
  slugs: Partial<Record<AppLocale, string>>,
): NonNullable<Metadata["alternates"]> {
  const path = (l: AppLocale) => getPathname({ locale: l, href: { pathname, params: { slug: slugs[l]! } } });
  const available = (Object.keys(slugs) as AppLocale[]).filter((l) => slugs[l]);
  const languages: Record<string, string> = {};
  for (const l of available) languages[hreflang[l]] = path(l);
  if (available.length > 1) {
    const x = available.includes(defaultLocale) ? defaultLocale : available[0];
    languages["x-default"] = path(x);
  }
  return { canonical: path(locale), languages };
}

/** JSON за <script type="application/ld+json">, без възможност за затваряне на тага. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
