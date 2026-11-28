"use client";

import { useState } from "react";

/** Голяма снимка и миниатюри, върху които може да се щракне. */
export function Gallery({
  files,
  alt,
  photoLabel,
  noPhoto,
}: {
  files: string[];
  alt: string;
  /** Шаблон с {n} и {total} */
  photoLabel: string;
  noPhoto: string;
}) {
  const [active, setActive] = useState(0);

  if (files.length === 0) {
    return (
      <div className="flex h-[320px] items-center justify-center rounded-3xl border border-line bg-card text-[13px] font-semibold text-muted sm:h-[440px]">
        {noPhoto}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-line bg-white sm:h-[440px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/machines/${files[active]}`}
          alt={alt}
          className="h-full w-full object-contain p-4"
        />
      </div>
      {files.length > 1 ? (
        <div className="grid grid-cols-3 gap-3.5">
          {files.map((f, i) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(i)}
              aria-label={photoLabel
                .replace("{n}", String(i + 1))
                .replace("{total}", String(files.length))}
              aria-pressed={i === active}
              className={`h-[90px] overflow-hidden rounded-2xl border bg-white sm:h-[110px] ${
                i === active ? "border-accent border-2" : "border-line"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/machines/${f}`}
                alt=""
                loading="lazy"
                className="h-full w-full object-contain p-1.5"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
