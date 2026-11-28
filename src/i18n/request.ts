import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import { mergeMessages } from "@/lib/merge";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const base = (await import("../../messages/bg.json")).default;
  const msgs =
    locale === "bg"
      ? base
      : mergeMessages(base, (await import(`../../messages/${locale}.json`)).default);
  return { locale, messages: msgs };
});
