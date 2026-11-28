import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { site } from "@/lib/catalog";

export async function inquiryHref(locale: AppLocale, productName?: string) {
  const t = await getTranslations({ locale, namespace: "mail" });
  const subject = productName ? t("product", { name: productName }) : t("subject");
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;
}
