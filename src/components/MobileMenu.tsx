"use client";

import { useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { Href } from "@/components/ui";

type Item = { label: string; href: Href | string; external?: boolean };

export function MobileMenu({
  items,
  inquiryHref,
  inquiryLabel,
  openLabel,
  closeLabel,
  children,
}: {
  items: Item[];
  inquiryHref: string;
  inquiryLabel: string;
  openLabel: string;
  closeLabel: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const linkCls = "block rounded-xl px-4 py-3 text-base font-semibold hover:bg-surface";

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute right-0 top-12 z-50 w-64 rounded-2xl border border-line bg-card p-2 shadow-lg"
        >
          {items.map((item) =>
            item.external ? (
              <a key={item.label} href={item.href as string} className={linkCls} onClick={close}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href as Href} className={linkCls} onClick={close}>
                {item.label}
              </Link>
            ),
          )}
          <a
            href={inquiryHref}
            onClick={close}
            className="mt-1 block rounded-full bg-btn px-4 py-3 text-center text-base font-bold text-btn-fg"
          >
            {inquiryLabel}
          </a>
          {children ? <div className="mt-2 flex justify-center border-t border-line pt-3">{children}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
