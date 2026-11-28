import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { enabledLocales, type AppLocale } from "@/i18n/routing";
import { ButtonLink, Container, MachineImage } from "@/components/ui";
import { ContactCta } from "@/components/ContactCta";
import { catalogPdf, getCatalog, type Product } from "@/lib/catalog";
import { inquiryHref } from "@/lib/mail";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/machines">): Promise<Metadata> {
  const { locale } = (await params) as { locale: AppLocale };
  const t = await getTranslations({ locale, namespace: "catalog" });
  return {
    title: t("title"),
    description: t("intro"),
    alternates: alternatesFor(locale, "/machines", enabledLocales),
  };
}

async function MachineCard({
  item,
  locale,
  more,
  noPhoto,
}: {
  item: Product;
  locale: AppLocale;
  more: string;
  noPhoto: string;
}) {
  const hasPage = true;
  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-card">
      <MachineImage file={item.images[0]} alt={item.name} className="h-[150px]" placeholder={noPhoto} />
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <h4 className="text-lg font-extrabold leading-tight">{item.name}</h4>
        <p className="text-[15px] leading-relaxed text-muted">{item.summary}</p>
        {item.highlights.length ? (
          <ul className="mt-1 flex flex-wrap gap-2">
            {item.highlights.map((t) => (
              <li key={t} className="rounded-full bg-surface px-3 py-1 text-[13px] font-semibold">
                {t}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto pt-2">
          {hasPage ? (
            <Link
              href={{ pathname: "/machines/[slug]", params: { slug: item.slug } }}
              className="font-bold text-accent-ink hover:underline"
            >
              {more}
            </Link>
          ) : (
            <a href={await inquiryHref(locale, item.name)} className="font-bold text-accent-ink hover:underline">
              {more}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function MachinesPage({ params }: PageProps<"/[locale]/machines">) {
  const { locale } = (await params) as { locale: AppLocale };
  setRequestLocale(locale);
  const [t, tp, catalog] = await Promise.all([
    getTranslations({ locale, namespace: "catalog" }),
    getTranslations({ locale, namespace: "product" }),
    getCatalog(locale),
  ]);
  const pdf = catalogPdf(locale);

  return (
    <>
      <section>
        <Container className="pb-10 pt-6 sm:pt-10">
          <div className="flex flex-col gap-5">
            <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-[56px] sm:leading-[1.05]">
              {t("title")}
            </h1>
            <p className="max-w-[680px] text-lg leading-relaxed text-muted">{t("intro")}</p>
            {pdf ? (
              <div>
                <ButtonLink href={pdf} variant="outline">{t("download")}</ButtonLink>
              </div>
            ) : null}
            <nav aria-label={t("categories")} className="mt-3 flex flex-wrap gap-2.5">
              {catalog.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="rounded-full border border-line px-4 py-2 text-sm font-bold transition hover:border-ink"
                >
                  {c.name}
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      {catalog.map((section, i) => (
        <section key={section.id} id={section.id} className={i % 2 === 0 ? "bg-surface" : ""}>
          <Container className="py-14 sm:py-16">
            <div className="flex flex-col gap-10">
              <div className="flex items-baseline gap-4">
                <span className="text-sm font-extrabold text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-[34px] sm:leading-[1.1]">
                  {section.name}
                </h2>
              </div>
              {section.subs.map((sub) => (
                <div key={sub.id} className="flex flex-col gap-5">
                  <h3 className="text-sm font-bold uppercase tracking-[0.04em] text-muted">{sub.name}</h3>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {sub.items.map((item) => (
                      <MachineCard key={item.id} item={item} locale={locale} more={t("more")} noPhoto={tp("noPhoto")} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <ContactCta locale={locale} />
    </>
  );
}
