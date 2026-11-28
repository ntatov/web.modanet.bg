import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import {
  ButtonLink,
  Container,
  Eyebrow,
  MachineImage,
  SectionTitle,
  TextLink,
  VideoCard,
} from "@/components/ui";
import {
  featured,
  inquiryHref,
  services,
  site,
  timeline,
  videos,
} from "@/data/site";
import { machineDetails } from "@/data/machines";

const tk = machineDetails["golden-cut-tk-2516"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section>
        <Container className="pb-20 pt-8 sm:pb-24 sm:pt-14">
          <div className="flex flex-wrap items-center gap-14">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
              <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.04em] text-muted">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                Технологично надграждане от 2018 г.
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[60px]">
                Кроячни машини и системи за вашето производство.
              </h1>
              <p className="max-w-[540px] text-lg leading-relaxed text-muted sm:text-xl">
                Консултираме, доставяме, инсталираме и обучаваме. Решения,
                съобразени с нуждите на всеки клиент.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <ButtonLink href="/machines">Разгледай машините</ButtonLink>
                <ButtonLink href={inquiryHref} variant="outline">
                  Изпрати запитване
                </ButtonLink>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="relative h-[320px] min-w-0 flex-[1_1_400px] overflow-hidden rounded-[28px] bg-surface lg:h-[460px]"
            >
              <div className="absolute -right-[70px] -top-[70px] h-[340px] w-[340px] rounded-full bg-accent" />
            </div>
          </div>
        </Container>
      </section>

      {/* МАШИНИ */}
      <section id="machines" className="bg-surface">
        <Container className="py-16 sm:py-20">
          <div className="flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionTitle>Машини и системи</SectionTitle>
              <TextLink href="/machines">Целият каталог →</TextLink>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((m) => (
                <article
                  key={m.name}
                  className="overflow-hidden rounded-[20px] border border-line bg-card"
                >
                  <MachineImage file={m.image} alt={m.name} className="h-[170px]" />
                  <div className="flex flex-col gap-2.5 p-6">
                    <span className="text-xs font-bold uppercase tracking-[0.04em] text-muted">
                      {m.category}
                    </span>
                    <h3 className="text-xl font-extrabold leading-tight">{m.name}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{m.text}</p>
                    <Link
                      href={m.href}
                      className="mt-1 font-bold text-accent-ink hover:underline"
                    >
                      Научи повече →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ИЗБРАНА МАШИНА */}
      <section>
        <Container className="py-16 sm:py-24">
          <div className="flex flex-wrap items-start gap-14">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
              <Eyebrow>Еднослойна кроячна система</Eyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-[40px] sm:leading-[1.1]">
                {tk.name}
              </h2>
              <p className="text-[17px] leading-relaxed text-muted">
                Автоматична машина за рязане на текстил на един слой, с
                вакуумно фиксиране на материала. Предлага се заедно със
                системата Design CAD.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/machines/golden-cut-tk-2516">Виж детайли</ButtonLink>
                <ButtonLink href={inquiryHref} variant="outline">
                  Запитване за оферта
                </ButtonLink>
              </div>
            </div>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
              <MachineImage
                file={tk.gallery[0]}
                alt={tk.name}
                className="h-[260px] rounded-[20px] border border-line"
                pad="p-4"
              />
              <div className="rounded-[20px] border border-line bg-card p-7">
                <dl>
                  {tk.highlights.map((row) => (
                    <div
                      key={row.label}
                      className="flex justify-between gap-4 border-b border-line py-3.5 text-[15px] last:border-b-0"
                    >
                      <dt className="text-muted">{row.label}</dt>
                      <dd className="text-right font-extrabold">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="pt-4 text-[13px] font-bold uppercase tracking-[0.04em] text-muted">
                  В комплекта
                </p>
                <ul className="mt-2.5 flex list-disc flex-col gap-1.5 pl-5">
                  {tk.kit.map((k) => (
                    <li key={k} className="text-[15px] leading-normal">
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ГАЛЕРИЯ */}
      <section id="gallery">
        <Container className="pb-20">
          <div className="flex flex-col gap-10">
            <SectionTitle>Машините в работа</SectionTitle>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {videos.map((v) => (
                <VideoCard key={v.id} id={v.id} label={v.label} title={v.title} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* УСЛУГИ */}
      <section id="services">
        <Container className="pb-20">
          <div className="flex flex-col gap-10">
            <SectionTitle>Услуги</SectionTitle>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <div
                  key={s.title}
                  className="flex flex-col gap-2.5 border-t-2 border-ink pt-[18px]"
                >
                  <span className="text-[13px] font-extrabold text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-extrabold">{s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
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
            <SectionTitle>За нас</SectionTitle>
            <p className="max-w-[680px] text-[17px] leading-relaxed text-muted">
              МОДАНЕТ.БГ е вашият партньор за технологично надграждане. От 2018 г.
              предлагаме решения, които подпомагат успешния бизнес растеж.
            </p>
            <ol className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
              {timeline.map((t) => (
                <li
                  key={t.year}
                  className="flex flex-col gap-3 border-t-2 border-ink pt-5"
                >
                  <span className="text-6xl font-extrabold leading-none tracking-[-0.04em] text-accent lg:text-[64px]">
                    {t.year}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold">{t.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{t.text}</p>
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
            <a
              href={site.portalUrl}
              className="flex flex-col gap-2 rounded-[20px] bg-surface p-8 transition hover:-translate-y-0.5"
            >
              <span className="text-[13px] font-bold text-muted">portal.modanet.bg</span>
              <span className="text-[26px] font-extrabold">Портал</span>
              <span className="text-[15px] leading-normal text-muted">
                Вход за клиенти и партньори.
              </span>
              <span className="font-bold text-accent-ink">Вход →</span>
            </a>
            <div className="flex flex-col gap-2 rounded-[20px] bg-surface p-8">
              <span className="text-[13px] font-bold text-muted">blog.modanet.bg</span>
              <span className="text-[26px] font-extrabold">Блог</span>
              <span className="text-[15px] leading-normal text-muted">
                Новини, съвети и ръководства за машините.
              </span>
              <span className="font-bold text-muted">Очаквайте скоро</span>
            </div>
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
