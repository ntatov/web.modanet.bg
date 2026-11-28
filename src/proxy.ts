import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, enabledLocales, type AppLocale } from "./i18n/routing";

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

// Адрес без език (/ или /mashini) → с език. Адреси с език минават непроменени.
export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1] as AppLocale;
  if (enabledLocales.includes(first)) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${await pick(req)}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url);
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
