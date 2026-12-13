import type { Metadata } from "next";
import { MachineImage } from "@/components/ui";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Container } from "@/components/ui";
import { ContactCta } from "@/components/ContactCta";
import { blogLocales, getPosts } from "@/lib/blog";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const { locale } = (await params) as { locale: AppLocale };
  const t = await getTranslations({ locale, namespace: "blog" });
  const hasPosts = getPosts(locale).length > 0;
  return {
    title: t("title"),
    description: t("intro"),
    alternates: hasPosts
      ? alternatesFor(locale, "/blog", blogLocales())
      : { canonical: `/${locale}/blog` },
    // Празен списък (напр. /ro/blog, преди да има статии) не се индексира.
    ...(hasPosts ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const { locale } = (await params) as { locale: AppLocale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "blog" });
  const posts = getPosts(locale);

  return (
    <>
      <section>
        <Container className="pb-20 pt-6 sm:pt-10">
          <div className="flex flex-col gap-5">
            <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-[56px] sm:leading-[1.05]">
              {t("title")}
            </h1>
            <p className="max-w-[680px] text-lg leading-relaxed text-muted">{t("intro")}</p>
          </div>

          {posts.length ? (
            <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug}>
                  <article className="group relative flex h-full flex-col gap-3 rounded-[20px] border border-line bg-card p-7 transition hover:-translate-y-0.5 hover:border-ink">
                    {p.image ? (
                      <MachineImage
                        file={p.image}
                        alt={p.imageAlt ?? p.title}
                        placeholder=""
                        className="mb-2 aspect-[16/10] rounded-[14px] border border-line"
                      />
                    ) : null}
                    <h2 className="text-2xl font-extrabold leading-snug tracking-tight sm:text-[28px]">
                      <Link
                        href={{ pathname: "/blog/[slug]", params: { slug: p.slug } }}
                        className="after:absolute after:inset-0 after:rounded-[20px]"
                      >
                        {p.title}
                      </Link>
                    </h2>
                    <p className="text-[15px] leading-relaxed text-muted">{p.description}</p>
                    <span className="mt-auto pt-2 font-bold text-accent-ink group-hover:underline">
                      {t("read")}
                    </span>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-12 rounded-[20px] bg-surface px-7 py-10 text-lg font-semibold text-muted">
              {t("empty")}
            </p>
          )}
        </Container>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
