"use client";

import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

/**
 * Превключвател на език: остава на същата страница.
 * На страница на машина, която няма превод на избрания език, води към каталога.
 * На статия в блога води към превода ѝ (друг slug), а без превод – към списъка със статии.
 */
export function LanguageSwitcher({
  label,
  names,
  availability,
  blogMap = {},
  className = "",
}: {
  label: string;
  names: Record<string, string>;
  availability: Record<string, string[]>;
  /** "<език>:<slug>" → slug на превода за всеки език (от lib/blog). */
  blogMap?: Record<string, Partial<Record<string, string>>>;
  className?: string;
}) {
  const current = useLocale() as AppLocale;
  const pathname = usePathname();
  const params = useParams<{ slug?: string }>();
  const slug = typeof params.slug === "string" ? params.slug : undefined;

  return (
    <nav aria-label={label} className={`flex items-center gap-1 text-[13px] font-extrabold ${className}`}>
      {routing.locales.map((l) => {
        const isCurrent = l === current;
        let href;
        if (pathname === "/blog/[slug]" && slug) {
          const target = blogMap[`${current}:${slug}`]?.[l];
          href = target
            ? ({ pathname, params: { slug: target } } as const)
            : ("/blog" as const);
        } else {
          const missing = pathname === "/machines/[slug]" && slug && !availability[slug]?.includes(l);
          href = missing
            ? ("/machines" as const)
            : ({ pathname, params: slug ? { slug } : undefined } as never);
        }
        return (
          <Link
            key={l}
            href={href}
            locale={l}
            hrefLang={l}
            lang={l}
            title={names[l]}
            aria-label={names[l]}
            aria-current={isCurrent ? "true" : undefined}
            onClick={() => {
              // Запомня ръчния избор, за да не го заменя автоматичното определяне по IP.
              document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`rounded-full px-2.5 py-1.5 uppercase transition ${
              isCurrent ? "bg-btn text-btn-fg" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </nav>
  );
}
