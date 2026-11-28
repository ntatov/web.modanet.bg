import { ButtonLink, Container } from "@/components/ui";
import { inquiryHref, site } from "@/data/site";

export function ContactCta() {
  return (
    <section id="contact" className="bg-inv text-inv-fg">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-12">
          <div className="flex flex-[1_1_440px] flex-col gap-3.5">
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-[40px]">
              Търсите машина? Разкажете ни какво кроите.
            </h2>
            <p className="text-[17px] leading-relaxed text-inv-muted">
              Изпратете запитване и получете отговор в рамките на 24 часа.
            </p>
          </div>
          <div className="flex flex-[1_1_320px] flex-col gap-3 text-base text-inv-muted">
            <a href={site.phoneHref} className="hover:underline">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
            <span>
              {site.hours} · {site.city}
            </span>
            <div className="mt-2">
              <ButtonLink href={inquiryHref}>Изпрати запитване</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
