import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { Container, MachineImage } from "@/components/ui";
import { catalog, catalogIntro, type CatalogItem } from "@/data/machines";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Машини и системи",
  description: catalogIntro,
  alternates: { canonical: "/machines" },
};

function inquiryFor(name: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(`Запитване: ${name}`)}`;
}

function MachineCard({ item }: { item: CatalogItem }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-card">
      <MachineImage file={item.image} alt={item.name} className="h-[150px]" />
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <h4 className="text-lg font-extrabold leading-tight">{item.name}</h4>
        <p className="text-[15px] leading-relaxed text-muted">{item.text}</p>
        {item.tags?.length ? (
          <ul className="mt-1 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-surface px-3 py-1 text-[13px] font-semibold"
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto pt-2">
          {item.slug ? (
            <Link
              href={`/machines/${item.slug}`}
              className="font-bold text-accent-ink hover:underline"
            >
              Научи повече →
            </Link>
          ) : (
            <a
              href={inquiryFor(item.name)}
              className="font-bold text-accent-ink hover:underline"
            >
              Запитване →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function MachinesPage() {
  return (
    <>
      <section>
        <Container className="pb-10 pt-6 sm:pt-10">
          <div className="flex flex-col gap-5">
            <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-[56px] sm:leading-[1.05]">
              Машини и системи
            </h1>
            <p className="max-w-[680px] text-lg leading-relaxed text-muted">
              {catalogIntro}
            </p>
            <nav aria-label="Категории" className="mt-3 flex flex-wrap gap-2.5">
              {catalog.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-full border border-line px-4 py-2 text-sm font-bold transition hover:border-ink"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      {catalog.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          className={i % 2 === 0 ? "bg-surface" : ""}
        >
          <Container className="py-14 sm:py-16">
            <div className="flex flex-col gap-10">
              <div className="flex items-baseline gap-4">
                <span className="text-sm font-extrabold text-accent-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-[34px] sm:leading-[1.1]">
                  {section.title}
                </h2>
              </div>
              {section.groups.map((group) => (
                <div key={group.title} className="flex flex-col gap-5">
                  <h3 className="text-sm font-bold uppercase tracking-[0.04em] text-muted">
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((item) => (
                      <MachineCard key={item.name} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <ContactCta />
    </>
  );
}
