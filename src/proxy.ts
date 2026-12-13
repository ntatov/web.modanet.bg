import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, enabledLocales, type AppLocale } from "./i18n/routing";
import { getPost } from "./lib/blog";

// Език по държава на посетителя (по IP). Държава без свой език → английски.
const byCountry: Record<string, AppLocale> = {
  BG: "bg", RO: "ro", MD: "ro", RS: "sr", MK: "mk", AL: "sq", XK: "sq",
};

function clientIp(req: NextRequest) {
  const xff = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return xff || req.headers.get("x-real-ip") || undefined;
}

async function countryOf(ip?: string) {
  if (!ip) return undefined;
  try {
    const geoip = (await import("geoip-country")).default;
    return geoip.lookup(ip)?.country;
  } catch (e) {
    console.error("geoip недостъпен:", e);
    return undefined;
  }
}

async function pick(req: NextRequest): Promise<AppLocale> {
  const saved = req.cookies.get("NEXT_LOCALE")?.value as AppLocale | undefined;
  if (saved && enabledLocales.includes(saved)) return saved;
  const country = await countryOf(clientIp(req));
  if (country) {
    const l = byCountry[country];
    return l && enabledLocales.includes(l) ? l : "en";
  }
  // IP неизвестен (напр. локална мрежа) → Accept-Language, иначе български
  const accept = req.headers.get("accept-language") ?? "";
  for (const part of accept.split(",")) {
    const code = part.trim().slice(0, 2).toLowerCase() as AppLocale;
    if (enabledLocales.includes(code)) return code;
  }
  return defaultLocale;
}

const notFoundText: Partial<Record<AppLocale, [string, string]>> = {
  bg: ["Статията не е намерена", "Към всички статии"],
  en: ["Article not found", "See all articles"],
  ro: ["Articolul nu a fost găsit", "Toate articolele"],
};

/**
 * Статия, която не съществува или не е публикувана → истински 404.
 * Страницата сама вика notFound(), но с Cache Components отговорът вече е
 * започнал с 200, затова проверката е тук, преди рендерирането.
 * Не е rewrite (зад reverse proxy rewrite от proxy опитваше HTTPS).
 */
function blogNotFound(locale: AppLocale, pathname: string) {
  const m = pathname.match(/^\/[a-z]{2}\/blog\/([^/]+)\/?$/);
  if (!m) return null;
  let slug: string;
  try {
    slug = decodeURIComponent(m[1]);
  } catch {
    slug = "";
  }
  if (slug && getPost(locale, slug)) return null;
  const [title, back] = notFoundText[locale] ?? notFoundText.en!;
  const html = `<!DOCTYPE html><html lang="${locale}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | МОДАНЕТ.БГ</title><style>body{font-family:system-ui,sans-serif;max-width:640px;margin:15vh auto;padding:0 20px;color:#2b2d31}a{color:#b8500a;font-weight:700}@media(prefers-color-scheme:dark){body{background:#2b2d31;color:#fff}a{color:#ff8a4d}}</style></head><body><h1>${title}</h1><p><a href="/${locale}/blog">${back}</a></p></body></html>`;
  return new NextResponse(html, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}

// Адрес без език (/ или /mashini) → с език. Адреси с език минават непроменени.
export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1] as AppLocale;
  if (enabledLocales.includes(first)) return blogNotFound(first, pathname) ?? NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${await pick(req)}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url);
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
