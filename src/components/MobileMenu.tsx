"use client";

import Link from "next/link";
import { useState } from "react";

type Item = { label: string; href: string; external?: boolean };

export function MobileMenu({
  items,
  inquiryHref,
}: {
  items: Item[];
  inquiryHref: string;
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
        aria-label={open ? "Затвори менюто" : "Отвори менюто"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line"
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute right-0 top-12 z-50 w-64 rounded-2xl border border-line bg-card p-2 shadow-lg"
        >
          {items.map((item) =>
            item.external ? (
              <a key={item.label} href={item.href} className={linkCls} onClick={close}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className={linkCls} onClick={close}>
                {item.label}
              </Link>
            ),
          )}
          <a
            href={inquiryHref}
            onClick={close}
            className="mt-1 block rounded-full bg-btn px-4 py-3 text-center text-base font-bold text-btn-fg"
          >
            Запитване
          </a>
        </div>
      ) : null}
    </div>
  );
}
