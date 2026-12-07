"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { TESTIMONIALS, type Testimonial } from "@/content/testimonials";
import { BRANDS } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { DemoNote } from "./primitives";

const BRAND_DOT: Record<string, string> = { weeding: "#C99A5B", sports: "#C1FF72", creative: "#5688FF" };

/** Carrossel de depoimentos demonstrativos com autoplay pausável. */
export function TestimonialCarousel({ items = TESTIMONIALS }: { items?: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dir, setDir] = useState(1);
  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + items.length) % items.length);
  };
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), 7000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused]);

  const t = items[i];
  const b = BRANDS[t.brand];
  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      aria-roledescription="carrossel"
      aria-label="Depoimentos demonstrativos"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="flex items-center gap-4 md:flex-col md:items-start">
            <span className="font-display text-6xl leading-none text-accent md:text-8xl" aria-hidden>
              “
            </span>
            <p className="font-display text-sm tracking-[0.2em] text-muted" aria-live="polite">
              {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
          </div>
        </div>
        <div className="relative min-h-[300px] md:col-span-9 md:min-h-[280px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: 40 * dir, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -40 * dir, filter: "blur(6px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              data-cursor="drag"
            >
              <blockquote className="text-[clamp(1.4rem,3vw,2.6rem)] font-light leading-[1.2] tracking-[-0.01em]">{t.quote}</blockquote>
              <figcaption className="mt-10 flex flex-wrap items-center gap-5">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full font-display text-sm font-bold"
                  style={{ background: BRAND_DOT[t.brand], color: t.brand === "creative" ? "#fff" : "#05070C" }}
                  aria-hidden
                >
                  {t.initials}
                </span>
                <span>
                  <span className="block font-display text-lg uppercase tracking-wide">{t.name}</span>
                  <span className="block text-sm text-muted">{t.role}</span>
                </span>
                <span className="ml-auto flex items-center gap-3 text-muted">
                  <Logo brand={t.brand} variant="h" className="h-5" color={BRAND_DOT[t.brand]} title={b.name} />
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
        <DemoNote>Depoimentos demonstrativos · serão substituídos por avaliações reais</DemoNote>
        <div className="flex items-center gap-5">
          <div className="hidden gap-1.5 sm:flex">
            {items.map((_, k) => (
              <button
                key={k}
                onClick={() => {
                  setDir(k > i ? 1 : -1);
                  setI(k);
                }}
                aria-label={`Depoimento ${k + 1}`}
                className="relative h-1 w-8 overflow-hidden rounded bg-line"
              >
                {k === i && (
                  <motion.span
                    key={`${i}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-accent"
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: paused ? 0 : 7, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>
          <button aria-label="Depoimento anterior" onClick={() => go(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition hover:bg-accent hover:text-on-accent">
            ←
          </button>
          <button aria-label="Próximo depoimento" onClick={() => go(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition hover:bg-accent hover:text-on-accent">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
