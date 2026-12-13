import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { enabledLocales, type AppLocale } from "@/i18n/routing";

/**
 * Статиите в блога: content/blog/<lang>/<slug>.mdx.
 * Статия с published: false не се връща от нито една функция тук,
 * затова не излиза в списъка, в sitemap и по адрес (404).
 */
export type PostMeta = {
  title: string;
  description: string;
  slug: string;
  lang: AppLocale;
  /** slug на превода за всеки език (само публикуваните преводи). */
  alternates: Partial<Record<AppLocale, string>>;
  keywords: string[];
  published: boolean;
  /** slug на машината от каталога, към която води блокът в края. */
  machine?: string;
  /** Снимка за корица: име на файл от public/machines. */
  image?: string;
  imageAlt?: string;
  /** Дата на публикуване (YYYY-MM-DD), по желание. */
  date?: string;
  /** Дата на последна промяна (YYYY-MM-DD), по желание. */
  updated?: string;
};

export type Post = PostMeta & { body: string };

const ROOT = path.join(process.cwd(), "content", "blog");

const isoDate = (v: unknown) =>
  v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === "string" ? v : undefined;

function readAll(): Post[] {
  const out: Post[] = [];
  for (const lang of enabledLocales) {
    const dir = path.join(ROOT, lang);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx")) continue;
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      const slug = String(data.slug ?? file.replace(/\.mdx$/, ""));
      if (`${slug}.mdx` !== file) {
        throw new Error(`content/blog/${lang}/${file}: slug „${slug}“ не съвпада с името на файла`);
      }
      if (data.lang && data.lang !== lang) {
        throw new Error(`content/blog/${lang}/${file}: lang „${data.lang}“ не съвпада с папката`);
      }
      out.push({
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        slug,
        lang,
        alternates: (data.alternates ?? {}) as PostMeta["alternates"],
        keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
        published: data.published === true,
        machine: data.machine ? String(data.machine) : undefined,
        image: data.image ? String(data.image) : undefined,
        imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
        date: isoDate(data.date),
        updated: isoDate(data.updated),
        body: content,
      });
    }
  }
  // Само публикуваните; преводите се пазят само ако и те са публикувани.
  const published = out.filter((p) => p.published);
  const exists = (l: AppLocale, s: string) => published.some((p) => p.lang === l && p.slug === s);
  for (const p of published) {
    p.alternates = Object.fromEntries(
      Object.entries(p.alternates).filter(([l, s]) => l !== p.lang && s && exists(l as AppLocale, s)),
    );
  }
  return published.sort(
    (a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title, a.lang),
  );
}

let cache: Post[] | undefined;
const metaOf = (p: Post): PostMeta => {
  const meta: Partial<Post> = { ...p };
  delete meta.body;
  return meta as PostMeta;
};
const all = () => (process.env.NODE_ENV === "production" ? (cache ??= readAll()) : readAll());

/** Публикуваните статии на даден език. */
export function getPosts(locale: AppLocale): PostMeta[] {
  return all()
    .filter((p) => p.lang === locale)
    .map(metaOf);
}

/** Публикувана статия по език и slug, иначе undefined. */
export function getPost(locale: AppLocale, slug: string): Post | undefined {
  return all().find((p) => p.lang === locale && p.slug === slug);
}

/** Всички публикувани статии (за generateStaticParams и sitemap). */
export function getAllPosts(): PostMeta[] {
  return all().map(metaOf);
}

/** Езиците, на които има поне една публикувана статия. */
export function blogLocales(): AppLocale[] {
  return enabledLocales.filter((l) => all().some((p) => p.lang === l));
}

/**
 * За превключвателя на език: "<език>:<slug>" → slug на превода за всеки език
 * (включително текущия). Език без превод липсва и води към /blog.
 */
export function blogSwitchMap(): Record<string, Partial<Record<AppLocale, string>>> {
  return Object.fromEntries(
    all().map((p) => [`${p.lang}:${p.slug}`, { ...p.alternates, [p.lang]: p.slug }]),
  );
}
