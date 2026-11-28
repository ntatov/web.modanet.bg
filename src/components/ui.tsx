import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export type Href = ComponentProps<typeof Link>["href"];

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

type Variant = "primary" | "outline" | "dark";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-95",
  outline: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-page",
  dark: "bg-btn text-btn-fg hover:opacity-90",
};

export function ButtonLink({
  href,
  variant = "primary",
  small = false,
  children,
}: {
  href: Href | string;
  variant?: Variant;
  small?: boolean;
  children: ReactNode;
}) {
  const cls = `inline-flex items-center justify-center rounded-full font-bold transition ${
    small ? "px-5 py-3 text-[15px]" : "px-7 py-3.5 text-base"
  } ${variants[variant]}`;
  const external = typeof href === "string" && /^(https?:|mailto:|tel:)/.test(href);
  if (external) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href as Href} className={cls}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs font-bold uppercase tracking-[0.04em] text-accent-ink">
      {children}
    </span>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-3xl font-extrabold tracking-tight sm:text-[40px] sm:leading-[1.1]">
      {children}
    </h2>
  );
}

export function PhotoPlaceholder({
  className = "",
  label,
}: {
  className?: string;
  label: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-chip text-[13px] font-semibold text-muted ${className}`}
    >
      {label}
    </div>
  );
}

export function VideoCard({
  id,
  label,
  title,
  watch,
}: {
  id: string;
  label?: string;
  title: string;
  watch: string;
}) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-[20px] border border-line bg-card transition hover:-translate-y-0.5"
    >
      <div className="relative flex h-[150px] items-center justify-center overflow-hidden bg-video">
        {/* Миниатюра от YouTube; ако липсва, остава тъмният фон. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
        />
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          aria-hidden="true"
          className="relative drop-shadow-lg"
        >
          <circle cx="28" cy="28" r="28" fill="#FF6B1A" />
          <path d="M23 18l17 10-17 10z" fill="#2B2D31" />
        </svg>
      </div>
      <div className="flex flex-col gap-1.5 p-5">
        {label ? (
          <span className="text-xs font-bold uppercase tracking-[0.04em] text-muted">
            {label}
          </span>
        ) : null}
        <span className="text-[17px] font-extrabold leading-snug">{title}</span>
        <span className="text-sm font-bold text-accent-ink group-hover:underline">
          {watch}
        </span>
      </div>
    </a>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: Href;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="font-bold text-accent-ink hover:underline">
      {children}
    </Link>
  );
}

/**
 * Снимка на машина от public/machines. Фонът е светъл и в тъмна тема,
 * защото снимките са с бял фон. Без снимка се показва заместител.
 */
export function MachineImage({
  file,
  alt,
  className = "",
  pad = "p-3",
  placeholder,
}: {
  file?: string;
  alt: string;
  className?: string;
  pad?: string;
  placeholder: string;
}) {
  if (!file) return <PhotoPlaceholder className={className} label={placeholder} />;
  return (
    <div className={`overflow-hidden bg-white ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/machines/${file}`}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-contain ${pad}`}
      />
    </div>
  );
}
