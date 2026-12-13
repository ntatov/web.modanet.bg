import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { enabledLocales, type AppLocale } from "@/i18n/routing";
import { ContactCta } from "@/components/ContactCta";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ButtonLink, Container, Eyebrow, MachineImage, SectionTitle, TextLink, VideoCard } from "@/components/ui";
import { featuredIds, getCategoryName, getProducts, heroSlideIds, portalUrl, videoIds } from "@/lib/catalog";
import { getPosts } from "@/lib/blog";
import { inquiryHref } from "@/lib/mail";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = (await params) as { locale: AppLocale };
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: { absolute: t("title") },
    description: t("description"),
    alternates: alternatesFor(locale, "/", enabledLocales),
  };
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: AppLocale };
  setRequestLocale(locale);
  const posts = getPosts(locale).slice(0, 3);
  const [t, th, tv, ts, ta, tp, tc, list, inquiry] = await Promise.all([
    getTranslations({ locale, namespace: "hero" }),
    getTranslations({ locale, namespace: "home" }),
    getTranslations({ locale, namespace: "videos" }),
    getTranslations({ locale, namespace: "services" }),
    getTranslations({ locale, namespace: "about" }),
    getTranslations({ locale, namespace: "portal" }),
    getTranslations({ locale, namespace: "product" }),
    getProducts(locale),
    inquiryHref(locale),
  ]);
  const byId = Object.fromEntries(list.map((p) => [p.id, p]));
  const featured = featuredIds.map((id) => byId[id]).filter(Boolean);
  const tk = byId["golden-cut-tk-2516"];
  const cats = await Promise.all(featured.map((p) => getCategoryName(locale, p.category)));
  const heroProducts = heroSlideIds.map((id) => byId[id]).filter((p) => p && p.hasPhoto && p.images[0]);
  const heroSlides = await Promise.all(
    heroProducts.map(async (p) => ({
      slug: p.slug,
      name: p.name,
      category: await getCategoryName(locale, p.category),
      image: p.images[0],
    })),
  );

  return (
    <>
      {/* HERO */}
      <section>
        <Container className="pb-20 pt-8 sm:pb-24 sm:pt-14">
          <div className="flex flex-wrap items-center gap-14">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
              <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.04em] text-muted">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                {t("eyebrow")}
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[60px]">
                {t("title")}
              </h1>
              <p className="max-w-[540px] text-lg leading-relaxed text-muted sm:text-xl">{t("text")}</p>
              <div className="flex flex-wrap gap-3.5">
                <ButtonLink href="/machines">{t("browse")}</ButtonLink>
                <ButtonLink href={inquiry} variant="outline">{t("inquiry")}</ButtonLink>
              </div>
            </div>
            <HeroCarousel
              slides={heroSlides}
              labels={{
                region: t("carousel.label"),
                prev: t("carousel.prev"),
                next: t("carousel.next"),
                goTo: t("carousel.goTo"),
              }}
            />
          </div>
        </Container>
      </section>

      {/* МАШИНИ */}
      <section id="machines" className="bg-surface">
        <Container className="py-16 sm:py-20">
          <div className="flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionTitle>{th("machinesTitle")}</SectionTitle>
              <TextLink href="/machines">{th("fullCatalog")}</TextLink>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((m, i) => (
                <article key={m.id} className="overflow-hidden rounded-[20px] border border-line bg-card">
                  <MachineImage file={m.images[0]} alt={m.name} className="h-[170px]" placeholder={tc("noPhoto")} />
                  <div className="flex flex-col gap-2.5 p-6">
                    <span className="text-xs font-bold uppercase tracking-[0.04em] text-muted">{cats[i]}</span>
                    <h3 className="text-xl font-extrabold leading-tight">{m.name}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{m.summary}</p>
                    <Link
                      href={{ pathname: "/machines/[slug]", params: { slug: m.slug } }}
                      className="mt-1 font-bold text-accent-ink hover:underline"
                    >
                      {th("learnMore")}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ИЗБРАНА МАШИНА */}
      {tk ? (
        <section>
          <Container className="py-16 sm:py-24">
            <div className="flex flex-wrap items-start gap-14">
              <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
                <Eyebrow>{th("selectedEyebrow")}</Eyebrow>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-[40px] sm:leading-[1.1]">{tk.name}</h2>
                <p className="text-[17px] leading-relaxed text-muted">{th("selectedText")}</p>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink href={{ pathname: "/machines/[slug]", params: { slug: tk.slug } }}>{th("details")}</ButtonLink>
                  <ButtonLink href={inquiry} variant="outline">{tc("inquiry")}</ButtonLink>
                </div>
              </div>
              <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
                <MachineImage
                  file={tk.images[0]}
                  alt={tk.name}
                  className="h-[260px] rounded-[20px] border border-line"
                  pad="p-4"
                  placeholder={tc("noPhoto")}
                />
                <div className="rounded-[20px] border border-line bg-card p-7">
                  <p className="pb-2 text-[13px] font-bold uppercase tracking-[0.04em] text-muted">{th("inKit")}</p>
                  <dl>
                    {(tk.specs ?? []).slice(0, 5).map(([label, value]) => (
                      <div
                        key={label}
                        className="flex justify-between gap-4 border-b border-line py-3.5 text-[15px] last:border-b-0"
                      >
                        <dt className="text-muted">{label}</dt>
                        <dd className="text-right font-extrabold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {/* ГАЛЕРИЯ */}
      <section id="gallery">
        <Container className="pb-20">
          <div className="flex flex-col gap-10">
            <SectionTitle>{tv("title")}</SectionTitle>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {videoIds.map((id, i) => (
                <VideoCard
                  key={id}
                  id={id}
                  label={tv(`v${i + 1}.label` as "v1.label")}
                  title={tv(`v${i + 1}.title` as "v1.title")}
                  watch={tv("watch")}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* УСЛУГИ */}
      <section id="services">
        <Container className="pb-20">
          <div className="flex flex-col gap-10">
            <SectionTitle>{ts("title")}</SectionTitle>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="flex flex-col gap-2.5 border-t-2 border-ink pt-[18px]">
                  <span className="text-[13px] font-extrabold text-accent-ink">{String(n).padStart(2, "0")}</span>
                  <h3 className="text-xl font-extrabold">{ts(`s${n}.title` as "s1.title")}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{ts(`s${n}.text` as "s1.text")}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ЗА НАС */}
      <section id="about" className="bg-surface">
        <Container className="py-16 sm:py-20">
          <div className="flex flex-col gap-10">
            <SectionTitle>{ta("title")}</SectionTitle>
            <p className="max-w-[680px] text-[17px] leading-relaxed text-muted">{ta("text")}</p>
            <ol className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
              {[1, 2, 3, 4, 5].map((n) => (
                <li key={n} className="flex flex-col gap-3 border-t-2 border-ink pt-5">
                  <span className="text-6xl font-extrabold leading-none tracking-[-0.04em] text-accent lg:text-[64px]">
                    {ta(`t${n}.year` as "t1.year")}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold">{ta(`t${n}.title` as "t1.title")}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{ta(`t${n}.text` as "t1.text")}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ПОРТАЛ И БЛОГ */}
      <section>
        <Container className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <a href={portalUrl} className="flex flex-col gap-2 rounded-[20px] bg-surface p-8 transition hover:-translate-y-0.5">
              <span className="text-[13px] font-bold text-muted">portal.modanet.bg</span>
              <span className="text-[26px] font-extrabold">{tp("title")}</span>
              <span className="text-[15px] leading-normal text-muted">{tp("text")}</span>
              <span className="font-bold text-accent-ink">{tp("enter")}</span>
            </a>
            <div className="flex flex-col gap-2 rounded-[20px] bg-surface p-8">
              <span className="text-[13px] font-bold text-muted">modanet.bg/blog</span>
              <span className="text-[26px] font-extrabold">{tp("blogTitle")}</span>
              <span className="text-[15px] leading-normal text-muted">{tp("blogText")}</span>
              {posts.length ? (
                <>
                  <ul className="mt-2 flex flex-col gap-2">
                    {posts.map((p) => (
                      <li key={p.slug} className="flex items-center gap-3">
                        {p.image ? (
                          <MachineImage
                            file={p.image}
                            alt={p.imageAlt ?? p.title}
                            placeholder=""
                            pad="p-1"
                            className="h-14 w-20 shrink-0 rounded-lg border border-line"
                          />
                        ) : null}
                        <Link
                          href={{ pathname: "/blog/[slug]", params: { slug: p.slug } }}
                          className="font-bold hover:text-accent-ink hover:underline"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/blog" className="mt-2 font-bold text-accent-ink">
                    {tp("allPosts")}
                  </Link>
                </>
              ) : (
                <span className="font-bold text-muted">{tp("soon")}</span>
              )}
            </div>
          </div>
        </Container>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
