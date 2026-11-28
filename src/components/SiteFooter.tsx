import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui";
import { site } from "@/data/site";

export function SiteFooter() {
  const linkCls = "text-muted hover:text-accent-ink";
  return (
    <footer>
      <Container className="py-14">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap justify-between gap-10">
            <Logo className="h-9 w-auto text-ink" />
            <div className="flex flex-wrap gap-x-16 gap-y-8 text-[15px]">
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold">Машини</span>
                <Link href="/machines" className={linkCls}>Каталог</Link>
                <Link href="/#services" className={linkCls}>Услуги</Link>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold">Фирма</span>
                <Link href="/#about" className={linkCls}>За нас</Link>
                <a href={site.portalUrl} className={linkCls}>Портал</a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold">Контакти</span>
                <a href={site.phoneHref} className={linkCls}>{site.phone}</a>
                <a href={`mailto:${site.email}`} className={linkCls}>{site.email}</a>
              </div>
            </div>
          </div>
          <div className="border-t border-line pt-5 text-[13px] text-muted">
            © 2026 {site.legalName}
          </div>
        </div>
      </Container>
    </footer>
  );
}
