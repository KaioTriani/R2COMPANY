"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/hooks";
import type { Partner } from "@/content/partners";

/** Marca demonstrativa desenhada em tipografia (placeholder de logo). */
export function PartnerMark({ p }: { p: Partner }) {
  if (p.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.logo} alt={p.name} title={p.name} className="h-10 w-auto max-w-[120px] object-contain sm:h-14 sm:max-w-[180px] md:h-20 md:max-w-[260px]" draggable={false} />;
  }
  const font = {
    wide: "font-display font-bold uppercase tracking-[0.28em] text-[0.95rem]",
    serif: "font-serif italic text-[1.7rem] tracking-tight",
    mono: "font-display uppercase tracking-[0.12em] text-[1rem] font-medium",
    heavy: "font-display font-black uppercase text-[1.35rem] tracking-tight",
    light: "font-sans font-light lowercase text-[1.45rem] tracking-tight",
  }[p.style];
  const mark = {
    circle: <span className="h-5 w-5 rounded-full bg-current" />,
    ring: <span className="h-5 w-5 rounded-full border-[3px] border-current" />,
    square: <span className="h-4 w-4 rotate-45 bg-current" />,
    triangle: <span className="h-0 w-0 border-x-[10px] border-b-[17px] border-x-transparent border-b-current" />,
    bars: (
      <span className="flex items-end gap-[3px]">
        <span className="h-3 w-[4px] bg-current" />
        <span className="h-5 w-[4px] bg-current" />
        <span className="h-4 w-[4px] bg-current" />
      </span>
    ),
    slash: <span className="h-6 w-[4px] skew-x-[-20deg] bg-current" />,
    none: null,
  }[p.mark];
  return (
    <span className="flex items-center gap-3 whitespace-nowrap" aria-label={p.real ? p.name : `${p.name} (marca demonstrativa)`}>
      {mark}
      <span className={font}>{p.name}</span>
    </span>
  );
}

/**
 * Faixa de logos em movimento contínuo.
 * Pausa no hover, aceita arrastar (mouse/touch) e botões de navegação manual.
 */
export function PartnerMarquee({ partners, speed = 40, label }: { partners: Partner[]; speed?: number; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const paused = useRef(false);
  const drag = useRef<{ x: number; o: number } | null>(null);
  const nudge = useRef(0);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(64, t - last) / 1000;
      last = t;
      const el = track.current;
      if (el) {
        const half = el.scrollWidth / 2;
        if (!paused.current && !drag.current && !reduce) offset.current -= speed * dt;
        if (nudge.current !== 0) {
          const step = nudge.current * 0.12;
          offset.current += step;
          nudge.current -= step;
          if (Math.abs(nudge.current) < 0.5) nudge.current = 0;
        }
        if (offset.current <= -half) offset.current += half;
        if (offset.current > 0) offset.current -= half;
        el.style.transform = `translate3d(${offset.current}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed, reduce]);

  const list = [...partners, ...partners, ...partners, ...partners];

  return (
    <div className="relative" aria-label={label} role="region">
      <div
        className="relative overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] touch-pan-y select-none"
        data-cursor="drag"
        onPointerEnter={() => (paused.current = true)}
        onPointerLeave={() => {
          paused.current = false;
          drag.current = null;
        }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, o: offset.current };
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current) offset.current = drag.current.o + (e.clientX - drag.current.x);
        }}
        onPointerUp={() => (drag.current = null)}
      >
        <div ref={track} className="flex w-max items-center will-change-transform">
          {list.map((p, i) => (
            <div
              key={p.name + i}
              className={`group flex h-16 items-center px-5 text-fg sm:h-24 sm:px-8 transition-all ${p.logo ? "opacity-90" : "opacity-40 grayscale"} duration-500 hover:opacity-100 hover:grayscale-0 md:px-12`}
            >
              <span className="transition-[color,transform] duration-500 group-hover:-translate-y-1 group-hover:text-accent">
                <PartnerMark p={p} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between gap-4">
        <p className="text-xs text-muted">{partners.every((p) => p.logo || p.real) ? "" : "Marcas fictícias, apenas ilustrativas. Não representam parcerias comerciais reais."}</p>
        <div className="flex gap-2">
          <button
            aria-label="Parceiros anteriores"
            onClick={() => (nudge.current += 260)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:bg-accent hover:text-on-accent"
          >
            ←
          </button>
          <button
            aria-label="Próximos parceiros"
            onClick={() => (nudge.current -= 260)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:bg-accent hover:text-on-accent"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
