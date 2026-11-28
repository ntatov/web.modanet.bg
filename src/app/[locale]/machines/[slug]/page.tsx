import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { ContactCta } from "@/components/ContactCta";
import { Gallery } from "@/components/Gallery";
import { ButtonLink, Container, Eyebrow, VideoCard } from "@/components/ui";
import { baseProducts, getAvailability, getCategoryName, getProduct } from "@/lib/catalog";
import { inquiryHref } from "@/lib/mail";
import { alternatesFor } from "@/lib/seo";

export async function generateStaticParams() {
  const availability = await getAvailability();
  return routing.locales.flatMap((locale) =>
    baseProducts
      .filter((p) => availability[p.slug]?.includes(locale))
      .map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({ params }: PageProps<"/[locale]/machines/[slug]">): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as AppLocale;
  const m = await getProduct(locale, slug);
  if (!m) return {};
  const availability = await getAvailability();
  return {
    title: m.name,
    description: m.description ?? m.summary,
    alternates: alternatesFor(
      locale,
      { pathname: "/machines/[slug]", params: { slug } },
      availability[slug] ?? [locale],
    ),
  };
}

export default async function MachinePage({ params }: PageProps<"/[locale]/machines/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = l as AppLocale;
  setRequestLocale(locale);
  const m = await getProduct(locale, slug);
  if (!m) notFound();

  const [t, tn, tpar, category, inquiry] = await Promise.all([
    getTranslations({ locale, namespace: "product" }),
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "partners" }),
    getCategoryName(locale, m.category),
    inquiryHref(locale, m.name),
  ]);
  const partner = `${tpar(m.partner)} · ${tpar(m.partner === "altin" ? "official" : "partner")}`;

  return (
    <>
      <section>
        <Container className="pb-20 pt-2">
          <div className="flex flex-col gap-7">
            <nav aria-label={t("breadcrumb")} className="flex flex-wrap gap-2 text-sm font-semibold text-muted">
              <Link href="/" className="hover:text-accent-ink">{t("home")}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/machines" className="hover:text-accent-ink">{t("machines")}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{m.name}</span>
            </nav>

            <div className="flex flex-wrap items-start gap-12">
              <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
                <Gallery
                  files={m.images}
                  alt={m.name}
                  photoLabel={t("photo")}
                  noPhoto={t("noPhoto")}
                />
              </div>

              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
                <Eyebrow>{category}</Eyebrow>
                <h1 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[52px]">{m.name}</h1>
                <p className="text-lg leading-relaxed text-muted">{m.description ?? m.summary}</p>
                {m.highlights.length ? (
                  <ul className="flex flex-wrap gap-3">
                    {m.highlights.map((h) => (
                      <li key={h} className="flex flex-[1_1_150px] flex-col gap-1 rounded-2xl bg-surface px-4 py-[18px]">
                        <span className="text-lg font-extrabold tracking-tight">{h}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p className="text-sm font-semibold text-muted">
                  {tpar("label")}: {partner}
                </p>
                <div className="flex flex-wrap items-center gap-3.5">
                  <ButtonLink href={inquiry}>{t("inquiry")}</ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {m.specs?.length ? (
        <section>
          <Container className="pb-20">
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl font-extrabold tracking-tight">{t("specs")}</h2>
              <dl className="max-w-[860px] rounded-[20px] border border-line bg-card px-7 py-3">
                {m.specs.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-5 border-b border-line py-3.5 text-[15px] last:border-b-0"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-extrabold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>
      ) : null}

      {m.features?.length ? (
        <section className="bg-surface">
          <Container className="py-16 sm:py-[72px]">
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl font-extrabold tracking-tight">{t("features")}</h2>
              <ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
                {m.features.map((f) => (
                  <li key={f} className="border-t-2 border-ink pt-4 text-[15px] leading-relaxed">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ) : null}

      {m.videos?.length ? (
        <section>
          <Container className="pb-24 pt-20">
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl font-extrabold tracking-tight">{t("videos")}</h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {m.videos.map((id, i) => (
                  <VideoCard key={id} id={id} title={m.videoTitles?.[i] ?? m.name} watch={t("watch")} />
                ))}
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <ContactCta locale={locale} />
    </>
  );
}
