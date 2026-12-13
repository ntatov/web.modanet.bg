import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MobileMenu } from "@/components/MobileMenu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ButtonLink, Container, type Href } from "@/components/ui";
import { portalUrl } from "@/lib/catalog";
import { inquiryHref } from "@/lib/mail";

export async function SiteHeader({
  locale,
  availability,
  langNames,
  blogMap,
}: {
  locale: AppLocale;
  availability: Record<string, string[]>;
  langNames: Record<string, string>;
  blogMap: Record<string, Partial<Record<string, string>>>;
}) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const th = await getTranslations({ locale, namespace: "theme" });
  const tl = await getTranslations({ locale, namespace: "lang" });
  const tm = await getTranslations({ locale, namespace: "meta" });
  const inquiry = await inquiryHref(locale);

  const items: { label: string; href: Href | string; external?: boolean }[] = [
    { label: t("machines"), href: "/machines" },
    { label: t("blog"), href: "/blog" },
    { label: t("services"), href: { pathname: "/", hash: "services" } },
    { label: t("gallery"), href: { pathname: "/", hash: "gallery" } },
    { label: t("about"), href: { pathname: "/", hash: "about" } },
    { label: t("portal"), href: portalUrl, external: true },
    { label: t("contacts"), href: { pathname: "/", hash: "contact" } },
  ];

  const switcher = (
    <LanguageSwitcher label={tl("label")} names={langNames} availability={availability} blogMap={blogMap} />
  );

  return (
    <header>
      <Container className="py-5 sm:py-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" aria-label={tm("home")} className="flex items-center">
            <Logo className="h-8 w-auto text-ink sm:h-10" />
          </Link>

          <nav
            aria-label={t("label")}
            className="hidden items-center gap-5 whitespace-nowrap text-[15px] font-semibold xl:flex"
          >
            {items.filter((item) => item.href !== "/blog").map((item) =>
              item.external ? (
                <a key={item.label} href={item.href as string} className="hover:text-accent-ink">
                  {item.label}
                </a>
              ) : (
                <Link key={item.label} href={item.href as Href} className="hover:text-accent-ink">
                  {item.label}
                </Link>
              ),
            )}
            <ButtonLink href="/blog" variant="outline" small>
              {t("blog")}
            </ButtonLink>
            <ButtonLink href={inquiry} variant="dark" small>
              {t("inquiry")}
            </ButtonLink>
            {switcher}
            <ThemeToggle label={th("toggle")} title={th("title")} />
          </nav>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle label={th("toggle")} title={th("title")} />
            <MobileMenu
              items={items}
              inquiryHref={inquiry}
              inquiryLabel={t("inquiry")}
              openLabel={t("openMenu")}
              closeLabel={t("closeMenu")}
            >
              {switcher}
            </MobileMenu>
          </div>
        </div>
      </Container>
    </header>
  );
}
