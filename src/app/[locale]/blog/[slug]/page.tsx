import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPathname, Link } from "@/i18n/navigation";
import { BASE_URL, type AppLocale } from "@/i18n/routing";
import { ButtonLink, Container, MachineImage } from "@/components/ui";
import { Mdx } from "@/components/Mdx";
import { getAllPosts, getPost } from "@/lib/blog";
import { getProduct } from "@/lib/catalog";
import { inquiryHref } from "@/lib/mail";
import { alternatesForSlugs, jsonLd, ogLocale } from "@/lib/seo";

/** Заместител, когато няма публикувани статии: Cache Components не приема празен списък. */
const NONE = "__none__";

export function generateStaticParams() {
  const posts = getAllPosts();
  if (!posts.length) return [{ locale: "bg", slug: NONE }];
  return posts.map((p) => ({ locale: p.lang, slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as AppLocale;
  const post = getPost(locale, slug);
  if (!post) return {};
  const tm = await getTranslations({ locale, namespace: "meta" });
  const alternates = alternatesForSlugs(locale, "/blog/[slug]", { ...post.alternates, [locale]: slug });
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates,
    openGraph: {
      type: "article",
      siteName: tm("siteName"),
      title: post.title,
      description: post.description,
      url: alternates.canonical as string,
      locale: ogLocale[locale],
      alternateLocale: (Object.keys(post.alternates) as AppLocale[]).map((x) => ogLocale[x]),
      ...(post.image ? { images: [{ url: `/machines/${post.image}`, alt: post.imageAlt ?? post.title }] } : {}),
      ...(post.date ? { publishedTime: post.date } : {}),
      ...(post.updated ? { modifiedTime: post.updated } : {}),
    },
  };
}

export default function BlogPostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  return (
    <Suspense fallback={<PostSkeleton />}>
      <BlogPost params={params} />
    </Suspense>
  );
}

function PostSkeleton() {
  return (
    <Container className="pb-20 pt-2">
      <div className="mx-auto flex max-w-[760px] animate-pulse flex-col gap-7" aria-hidden="true">
        <div className="h-5 w-40 rounded-full bg-surface" />
        <div className="flex flex-col gap-4">
          <div className="h-12 w-full rounded-2xl bg-surface sm:h-16" />
          <div className="h-12 w-4/5 rounded-2xl bg-surface sm:h-16" />
          <div className="h-6 w-full rounded-full bg-surface" />
        </div>
        <div className="h-64 w-full rounded-[14px] bg-surface" />
        <div className="h-4 w-full rounded-full bg-surface" />
        <div className="h-4 w-11/12 rounded-full bg-surface" />
        <div className="h-4 w-10/12 rounded-full bg-surface" />
      </div>
    </Container>
  );
}

async function BlogPost({ params }: { params: PageProps<"/[locale]/blog/[slug]">["params"] }) {
  const { locale: l, slug } = await params;
  const locale = l as AppLocale;
  setRequestLocale(locale);
  const post = getPost(locale, slug);
  if (!post) notFound();

  const [t, tp, tm, inquiry, machine] = await Promise.all([
    getTranslations({ locale, namespace: "blog" }),
    getTranslations({ locale, namespace: "product" }),
    getTranslations({ locale, namespace: "meta" }),
    inquiryHref(locale),
    post.machine ? getProduct(locale, post.machine) : undefined,
  ]);

  const url = BASE_URL + getPathname({ locale, href: { pathname: "/blog/[slug]", params: { slug } } });
  const org = { "@type": "Organization", name: tm("siteName"), url: BASE_URL };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    inLanguage: locale,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: post.keywords.join(", "),
    author: org,
    publisher: org,
    ...(post.date ? { datePublished: post.date } : {}),
    ...(post.updated || post.date ? { dateModified: post.updated ?? post.date } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article) }} />
      <article>
        <Container className="pb-20 pt-2">
          <div className="mx-auto flex max-w-[760px] flex-col gap-7">
            <nav aria-label={tp("breadcrumb")} className="flex flex-wrap gap-2 text-sm font-semibold text-muted">
              <Link href="/" className="hover:text-accent-ink">{tp("home")}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="hover:text-accent-ink">{t("title")}</Link>
            </nav>

            <header className="flex flex-col gap-4">
              <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[60px]">
                {post.title}
              </h1>
              <p className="text-lg leading-relaxed text-muted">{post.description}</p>
            </header>

            {post.image ? (
              <MachineImage
                file={post.image}
                alt={post.imageAlt ?? post.title}
                placeholder=""
                pad="p-4"
                className="aspect-[16/9] rounded-[14px] border border-line"
              />
            ) : null}

            <Mdx source={post.body} inquiryHref={inquiry} />

            <aside className="mt-6 flex flex-col gap-4 rounded-[20px] bg-surface p-7 sm:p-8">
              <h2 className="text-2xl font-extrabold tracking-tight">{t("ctaTitle")}</h2>
              <p className="text-[15px] leading-relaxed text-muted">{t("ctaText")}</p>
              <div className="flex flex-wrap items-center gap-3.5">
                <ButtonLink href={inquiry}>{t("ctaInquiry")}</ButtonLink>
                {machine ? (
                  <ButtonLink
                    href={{ pathname: "/machines/[slug]", params: { slug: machine.slug } }}
                    variant="outline"
                  >
                    {t("ctaMachine", { name: machine.name })}
                  </ButtonLink>
                ) : null}
              </div>
            </aside>

            <Link href="/blog" className="font-bold text-accent-ink hover:underline">
              {t("back")}
            </Link>
          </div>
        </Container>
      </article>
    </>
  );
}
