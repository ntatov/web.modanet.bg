import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MobileMenu } from "@/components/MobileMenu";
import { ButtonLink, Container } from "@/components/ui";
import { inquiryHref, nav } from "@/data/site";

export function SiteHeader() {
  return (
    <header>
      <Container className="py-5 sm:py-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" aria-label="МОДАНЕТ.БГ – начало" className="flex items-center">
            <Logo className="h-8 w-auto text-ink sm:h-10" />
          </Link>

          <nav
            aria-label="Основна навигация"
            className="hidden items-center gap-7 text-[15px] font-semibold lg:flex"
          >
            {nav.map((item) =>
              "external" in item ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover:text-accent-ink"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-accent-ink"
                >
                  {item.label}
                </Link>
              ),
            )}
            <ButtonLink href={inquiryHref} variant="dark" small>
              Запитване
            </ButtonLink>
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <MobileMenu items={[...nav]} inquiryHref={inquiryHref} />
          </div>
        </div>
      </Container>
    </header>
  );
}
