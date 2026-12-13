import { defineRouting } from "next-intl/routing";
import config from "../../data/i18n.config.json";

/** Всички езици, за които структурата е готова. */
export type AppLocale = "bg" | "en" | "ro" | "sr" | "mk" | "sq";

export const allLocales = config.locales as AppLocale[];
/** Включените езици (data/i18n.config.json → enabled). Нов език = нови JSON файлове + име тук. */
export const enabledLocales = config.enabled as AppLocale[];
export const defaultLocale = config.defaultLocale as AppLocale;

const seg = (o: Record<AppLocale, string>) => o;
export const machines = seg({
  bg: "mashini",
  en: "machines",
  ro: "masini",
  sr: "masine",
  mk: "mashini",
  sq: "makineri",
});

const localized = (suffix: string) =>
  Object.fromEntries(
    Object.entries(machines).map(([l, s]) => [l, `/${s}${suffix}`]),
  ) as Record<AppLocale, string>;

export const routing = defineRouting({
  locales: enabledLocales,
  defaultLocale,
  localePrefix: "always",
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/machines": localized(""),
    "/machines/[slug]": localized("/[slug]"),
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
  },
});

export const BASE_URL = "https://modanet.bg";
