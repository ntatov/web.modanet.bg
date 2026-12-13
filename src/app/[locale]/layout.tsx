import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "@fontsource-variable/manrope";
import "../globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { BASE_URL, routing, type AppLocale } from "@/i18n/routing";
import { getAvailability } from "@/lib/catalog";
import { blogSwitchMap } from "@/lib/blog";
import { htmlLang, ogLocale } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(BASE_URL),
    title: { default: t("title"), template: `%s | ${t("siteName")}` },
    description: t("description"),
    openGraph: { siteName: t("siteName"), locale: ogLocale[locale as AppLocale], type: "website" },
  };
}

// Задава запазената тема преди първото рисуване, за да няма премигване.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) notFound();
  const locale = raw as AppLocale;
  setRequestLocale(locale);

  const availability = await getAvailability();
  const blogMap = blogSwitchMap();
  const tl = await getTranslations({ locale, namespace: "lang" });
  const langNames = tl.raw("names") as Record<string, string>;
  const backToTop = (await getTranslations({ locale }))("backToTop");

  return (
    <html
      lang={htmlLang[locale]}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <NextIntlClientProvider messages={{}}>
          <SiteHeader locale={locale} availability={availability} langNames={langNames} blogMap={blogMap} />
          <main className="flex-1">{children}</main>
          <SiteFooter locale={locale} availability={availability} langNames={langNames} blogMap={blogMap} />
          <BackToTop label={backToTop} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
