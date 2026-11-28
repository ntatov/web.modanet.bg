import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/ContactCta";
import {
  ButtonLink,
  Container,
  Eyebrow,
  PhotoPlaceholder,
  VideoCard,
} from "@/components/ui";
import { machineDetails } from "@/data/machines";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(machineDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = machineDetails[slug];
  if (!m) return {};
  return {
    title: m.name,
    description: m.lead,
    alternates: { canonical: `/machines/${m.slug}` },
  };
}

export default async function MachinePage({ params }: Props) {
  const { slug } = await params;
  const m = machineDetails[slug];
  if (!m) notFound();

  const inquiry = `mailto:${site.email}?subject=${encodeURIComponent(
    `Запитване за оферта: ${m.name}`,
  )}`;

  return (
    <>
      <section>
        <Container className="pb-20 pt-2">
          <div className="flex flex-col gap-7">
            <nav
              aria-label="Път до страницата"
              className="flex flex-wrap gap-2 text-sm font-semibold text-muted"
            >
              <Link href="/" className="hover:text-accent-ink">Начало</Link>
              <span aria-hidden="true">/</span>
              <Link href="/machines" className="hover:text-accent-ink">Машини</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{m.name}</span>
            </nav>

            <div className="flex flex-wrap items-start gap-12">
              <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
                <PhotoPlaceholder
                  className="h-[320px] rounded-3xl border border-line !bg-card sm:h-[440px]"
                  label={`Снимка на ${m.name} предстои`}
                />
                <div className="grid grid-cols-3 gap-3.5">
                  {[0, 1, 2].map((n) => (
                    <PhotoPlaceholder
                      key={n}
                      className="h-[90px] rounded-2xl border border-line !bg-card sm:h-[110px]"
                      label=""
                    />
                  ))}
                </div>
              </div>

              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
                <Eyebrow>{m.eyebrow}</Eyebrow>
                <h1 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[52px]">
                  {m.name}
                </h1>
                <p className="text-lg leading-relaxed text-muted">{m.lead}</p>
                <div className="flex flex-wrap gap-3">
                  {m.stats.map((s) => (
                    <div
                      key={s.label}
                      className="flex flex-[1_1_150px] flex-col gap-1 rounded-2xl bg-surface px-5 py-[18px]"
                    >
                      <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
                        {s.value}
                      </span>
                      <span className="text-[13px] font-semibold text-muted">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3.5">
                  <ButtonLink href={inquiry}>Запитване за оферта</ButtonLink>
                  <span className="text-sm font-semibold text-muted">
                    Цена: по запитване
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="pb-20">
          <div className="flex flex-col gap-8">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Технически характеристики
            </h2>
            <div className="flex flex-wrap items-start gap-8">
              <dl className="min-w-0 flex-[2_1_560px] rounded-[20px] border border-line bg-card px-7 py-3">
                {m.specs.map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between gap-5 border-b border-line py-3.5 text-[15px] last:border-b-0"
                  >
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="text-right font-extrabold">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
                <div className="rounded-[20px] bg-surface p-7">
                  <h3 className="text-lg font-extrabold">Инструменти</h3>
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
                    {m.tools.map((t) => (
                      <li key={t} className="text-[15px] leading-normal">{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[20px] bg-surface p-7">
                  <h3 className="text-lg font-extrabold">В комплекта</h3>
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
                    {m.kit.map((t) => (
                      <li key={t} className="text-[15px] leading-normal">{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface">
        <Container className="py-16 sm:py-[72px]">
          <div className="flex flex-col gap-8">
            <h2 className="text-3xl font-extrabold tracking-tight">Предимства</h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {m.advantages.map((a) => (
                <div
                  key={a.title}
                  className="flex flex-col gap-2.5 border-t-2 border-ink pt-[18px]"
                >
                  <h3 className="text-[19px] font-extrabold">{a.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="pb-24 pt-20">
          <div className="flex flex-col gap-8">
            <h2 className="text-3xl font-extrabold tracking-tight">Видео</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {m.videos.map((v) => (
                <VideoCard key={v.id} id={v.id} title={v.title} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
