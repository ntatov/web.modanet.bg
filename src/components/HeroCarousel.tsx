"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@/i18n/navigation";

export type HeroSlide = {
  slug: string;
  name: string;
  category: string;
  image: string;
};

type Labels = {
  region: string;
  prev: string;
  next: string;
  /** Шаблон с {n} и {total} */
  goTo: string;
};

const INTERVAL = 5500;
// Позиция на оранжевия кръг за всеки слайд (в px спрямо горния десен ъгъл).
const CIRCLE = [
  { x: 0, y: 0, s: 1 },
  { x: -26, y: 18, s: 0.94 },
  { x: 12, y: 30, s: 1.05 },
  { x: -14, y: -10, s: 0.98 },
];

/** Въртележка с машини в героя: автоматична смяна, плъзгане, стрелки и лек паралакс. */
export function HeroCarousel({ slides, labels }: { slides: HeroSlide[]; labels: Labels }) {
  const total = slides.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);

  const go = useCallback((i: number) => setActive(((i % total) + total) % total), [total]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const autoplay = total > 1 && !paused && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [autoplay, active, go]);

  if (total === 0) return null;

  const circle = CIRCLE[active % CIRCLE.length];
  const px = reduced ? 0 : tilt.x;
  const py = reduced ? 0 : tilt.y;
  const slide = slides[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.region}
      className="group relative h-[340px] min-w-0 flex-[1_1_400px] touch-pan-y select-none overflow-hidden rounded-[28px] bg-surface lg:h-[460px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setTilt({ x: 0, y: 0 });
      }}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      onPointerDown={(e) => {
        swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
        moved.current = false;
      }}
      onPointerUp={(e) => {
        const s = swipe.current;
        swipe.current = null;
        if (!s || s.id !== e.pointerId) return;
        const dx = e.clientX - s.x;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) {
          moved.current = true;
          go(active + (dx < 0 ? 1 : -1));
        }
      }}
      onClickCapture={(e) => {
        // След плъзгане не отваряме машината.
        if (moved.current) {
          e.preventDefault();
          e.stopPropagation();
          moved.current = false;
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      {/* Оранжевият кръг: сменя мястото си с всеки слайд и следва мишката */}
      <div
        aria-hidden="true"
        className="absolute -right-[70px] -top-[70px] h-[300px] w-[300px] rounded-full bg-accent transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] lg:h-[340px] lg:w-[340px]"
        style={{
          transform: `translate(${circle.x + px * -24}px, ${circle.y + py * -24}px) scale(${circle.s})`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[86px] left-[22px] h-3 w-3 rounded-full bg-accent opacity-70 transition-transform duration-700"
        style={{ transform: `translate(${px * 14}px, ${py * 14}px)` }}
      />

      {/* Снимките */}
      <div
        className="absolute inset-x-6 top-6 bottom-[104px] sm:inset-x-10 sm:top-10 lg:bottom-[116px]"
        style={{ transform: `translate(${px * 10}px, ${py * 10}px)`, transition: "transform 400ms ease-out" }}
      >
        {slides.map((s, i) => {
          const on = i === active;
          return (
            <div
              key={s.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={labels.goTo.replace("{n}", String(i + 1)).replace("{total}", String(total))}
              aria-hidden={!on}
              className="absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-700 ease-out"
              style={
                {
                  opacity: on ? 1 : 0,
                  transform: on ? "none" : `translateX(${i < active ? -28 : 28}px) scale(.97)`,
                  pointerEvents: on ? "auto" : "none",
                } as CSSProperties
              }
            >
              <Link
                href={{ pathname: "/machines/[slug]", params: { slug: s.slug } }}
                tabIndex={on ? 0 : -1}
                draggable={false}
                className="flex h-full w-full items-center justify-center rounded-[20px] bg-white p-3 shadow-[0_18px_50px_-20px_rgba(43,45,49,.45)] transition-transform duration-500 hover:scale-[1.015] sm:p-5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/machines/${s.image}`}
                  alt={s.name}
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="max-h-full max-w-full rounded-xl object-contain"
                />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Надпис и управление */}
      <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4 sm:inset-x-10 sm:bottom-7">
        <div className="min-w-0" aria-live={autoplay ? "off" : "polite"}>
          <p className="truncate text-xs font-bold uppercase tracking-[0.04em] text-muted">{slide.category}</p>
          <Link
            href={{ pathname: "/machines/[slug]", params: { slug: slide.slug } }}
            className="mt-1 block truncate text-lg font-extrabold leading-tight hover:underline sm:text-xl"
          >
            {slide.name}
          </Link>
        </div>
        {total > 1 ? (
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex">
              {slides.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={labels.goTo.replace("{n}", String(i + 1)).replace("{total}", String(total))}
                  aria-current={i === active}
                  className={`relative h-1.5 overflow-hidden rounded-full bg-chip transition-all duration-300 ${
                    i === active ? "w-8" : "w-1.5 hover:bg-muted"
                  }`}
                >
                  {i === active ? (
                    <span
                      key={`${active}-${autoplay}`}
                      className={`absolute inset-y-0 left-0 rounded-full bg-accent ${autoplay ? "hero-progress" : "w-full"}`}
                      style={{ animationDuration: `${INTERVAL}ms` }}
                    />
                  ) : null}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label={labels.prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-ink text-ink transition hover:bg-ink hover:text-page"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label={labels.next}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-on-accent transition hover:brightness-95"
            >
              <Arrow dir="right" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
