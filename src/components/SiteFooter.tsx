import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { phoneHref, portalUrl, site } from "@/lib/catalog";

export async function SiteFooter({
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
  const t = await getTranslations({ locale, namespace: "footer" });
  const tl = await getTranslations({ locale, namespace: "lang" });
  const linkCls = "text-muted hover:text-accent-ink";
  return (
    <footer>
      <Container className="py-14">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap justify-between gap-10">
            <Logo className="h-9 w-auto text-ink" />
            <div className="flex flex-wrap gap-x-16 gap-y-8 text-[15px]">
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold">{t("machines")}</span>
                <Link href="/machines" className={linkCls}>{t("catalog")}</Link>
                <Link href={{ pathname: "/", hash: "services" }} className={linkCls}>{t("services")}</Link>
                <Link href="/blog" className={linkCls}>{t("blog")}</Link>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold">{t("company")}</span>
                <Link href={{ pathname: "/", hash: "about" }} className={linkCls}>{t("about")}</Link>
                <a href={portalUrl} className={linkCls}>{t("portal")}</a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold">{t("contacts")}</span>
                <a href={phoneHref} className={linkCls}>{site.contact.phone}</a>
                <a href={`mailto:${site.contact.email}`} className={linkCls}>{site.contact.email}</a>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-[13px] text-muted">
            <span>{t("rights")}</span>
            <Link href="/blog" className="font-semibold text-ink hover:text-accent-ink">{t("blog")}</Link>
            <LanguageSwitcher label={tl("label")} names={langNames} availability={availability} blogMap={blogMap} />
          </div>
        </div>
      </Container>
    </footer>
  );
}
