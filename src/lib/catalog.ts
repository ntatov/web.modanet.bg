import fs from "node:fs";
import path from "node:path";
import products from "../../data/products.json";
import categoriesData from "../../data/categories.json";
import site from "../../data/site.json";
import { enabledLocales, type AppLocale } from "@/i18n/routing";

export { site };

export type ProductBase = {
  id: string;
  slug: string;
  order: number;
  category: string;
  subcategory: string;
  partner: "altin" | "alfa";
  images: string[];
  hasPhoto: boolean;
  videos?: string[];
};

export type ProductText = {
  name: string;
  summary: string;
  highlights: string[];
  description?: string;
  specs?: [string, string][];
  features?: string[];
  videoTitles?: string[];
};

export type Product = ProductBase & ProductText;

type TextMap = Record<string, ProductText>;
type CatText = { categories: Record<string, string>; subcategories: Record<string, string> };

export const baseProducts = products as ProductBase[];

async function loadTexts(locale: AppLocale): Promise<TextMap> {
  try {
    return (await import(`../../data/products.i18n/${locale}.json`)).default as TextMap;
  } catch {
    return {};
  }
}

async function loadCats(locale: AppLocale): Promise<CatText> {
  try {
    return (await import(`../../data/categories.i18n/${locale}.json`)).default as CatText;
  } catch {
    return { categories: {}, subcategories: {} };
  }
}

/** Продуктите за даден език. Страница на продукт без превод за езика не се показва. */
export async function getProducts(locale: AppLocale): Promise<Product[]> {
  const [bg, texts] = await Promise.all([loadTexts("bg"), loadTexts(locale)]);
  return baseProducts
    .filter((p) => texts[p.id])
    .map((p) => ({ ...p, ...bg[p.id], ...texts[p.id] }) as Product)
    .sort((a, b) => a.order - b.order);
}

export async function getProduct(locale: AppLocale, slug: string) {
  return (await getProducts(locale)).find((p) => p.slug === slug);
}

export async function getCatalog(locale: AppLocale) {
  const [list, cat, bgCat] = await Promise.all([getProducts(locale), loadCats(locale), loadCats("bg")]);
  const cn = (id: string) => cat.categories[id] || bgCat.categories[id] || id;
  const sn = (id: string) => cat.subcategories[id] || bgCat.subcategories[id] || id;
  return [...categoriesData]
    .sort((a, b) => a.order - b.order)
    .map((c) => ({
      id: c.id,
      name: cn(c.id),
      subs: c.subcategories
        .map((s) => ({ id: s, name: sn(s), items: list.filter((p) => p.subcategory === s) }))
        .filter((s) => s.items.length > 0),
    }))
    .filter((c) => c.subs.length > 0);
}

export async function getCategoryName(locale: AppLocale, id: string) {
  const [cat, bgCat] = await Promise.all([loadCats(locale), loadCats("bg")]);
  return cat.categories[id] || bgCat.categories[id] || id;
}

/** slug → езици, на които продуктът има превод (за превключвателя и hreflang). */
export async function getAvailability() {
  const out: Record<string, AppLocale[]> = {};
  for (const l of enabledLocales) {
    const t = await loadTexts(l);
    for (const p of baseProducts) if (t[p.id]) (out[p.slug] ??= []).push(l);
  }
  return out;
}

/** Пътят до PDF каталога за езика, ако файлът съществува в public/catalog. */
export function catalogPdf(locale: AppLocale): string | null {
  const rel = `catalog/modanet-katalog-${locale}.pdf`;
  return fs.existsSync(path.join(process.cwd(), "public", rel)) ? `/${rel}` : null;
}

export const featuredIds = [
  "golden-cut-tk-2516",
  "automatic-spreading-machine",
  "designcad",
  "dante-smart-hp45",
];

/** Машините във въртележката на началната страница (по ред). */
export const heroSlideIds = [
  "golden-cut-ck-2025",
  "golden-cut-tk-2516",
  "automatic-spreading-machine",
  "alfa-sponge-240-cnc",
  "dante-smart-hp45",
  "alfa-ad-600-rotary",
];

export const videoIds = ["2nUQBJcDWCk", "WkaQMLywuiA", "IpRnMQN3aaw", "vRrYquFaqYI"] as const;

export const portalUrl = "https://portal.modanet.bg";
export const phoneHref = `tel:${site.contact.phone.replace(/\s/g, "")}`;
