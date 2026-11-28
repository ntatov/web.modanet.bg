import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { ButtonLink, Container } from "@/components/ui";
import { phoneHref, site } from "@/lib/catalog";
import { inquiryHref } from "@/lib/mail";

export async function ContactCta({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const tc = await getTranslations({ locale, namespace: "contact" });
  return (
    <section id="contact" className="bg-inv text-inv-fg">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-12">
          <div className="flex flex-[1_1_440px] flex-col gap-3.5">
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-[40px]">
              {t("title")}
            </h2>
            <p className="text-[17px] leading-relaxed text-inv-muted">{t("text")}</p>
          </div>
          <div className="flex flex-[1_1_320px] flex-col gap-3 text-base text-inv-muted">
            <a href={phoneHref} className="hover:underline">{site.contact.phone}</a>
            <a href={`mailto:${site.contact.email}`} className="hover:underline">{site.contact.email}</a>
            <span>
              {tc("hours")} · {tc("city")}
            </span>
            <div className="mt-2">
              <ButtonLink href={await inquiryHref(locale)}>{t("send")}</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
