import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { defaultLocale, enabledLocales, routing, type AppLocale } from "./i18n/routing";

// Език по държава на посетителя (по IP). Държава без свой език → английски.
const byCountry: Record<string, AppLocale> = {
  BG: "bg", RO: "ro", MD: "ro", RS: "sr", MK: "mk", AL: "sq", XK: "sq",
};

const intl = createMiddleware(routing);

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

export default async function proxy(req: NextRequest) {
  // Само при вход от началната страница и само ако посетителят не е избирал език ръчно.
  if (req.nextUrl.pathname === "/") {
    const saved = req.cookies.get("NEXT_LOCALE")?.value as AppLocale | undefined;
    const locale = saved && enabledLocales.includes(saved) ? saved : await pick(req);
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}`;
    const res = NextResponse.redirect(url);
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }
  return intl(req);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
