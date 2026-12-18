"use client";

import { useEffect, useRef, useState } from "react";

import { CREATIVE_INSTAGRAMS } from "@/content/brands";
import { Reveal } from "@/components/motion/Reveal";

/** Prévia ao vivo dos Instagrams atendidos pela R2 Creative, com botão para o perfil. */
export function InstagramGrid({ dark = false, limit }: { dark?: boolean; limit?: number }) {
  const list = limit ? CREATIVE_INSTAGRAMS.slice(0, limit) : CREATIVE_INSTAGRAMS;
  const card = dark ? "border-white/10 bg-[#0B0F1A]" : "border-[#185CFF]/15 bg-white shadow-[0_24px_50px_-30px_rgba(24,92,255,.45)]";
  return (
    <>
      <p aria-hidden className="mb-4 flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.25em] text-muted sm:hidden">
        Arraste para o lado <span className="inline-block animate-[nudge_1.6s_ease-in-out_infinite]">→</span>
      </p>
    <ul className={`swipe-row gap-4 sm:grid sm:grid-cols-2 sm:gap-6 ${list.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {list.map((c, k) => (
        <Reveal key={c.handle} delay={(k % 4) * 0.06} className="swipe-item h-full sm:w-auto">
          <li className={`flex h-full flex-col overflow-hidden rounded-2xl border ${card}`}>
            <div className="relative h-[380px] sm:h-[420px] overflow-hidden bg-white">
              <ScaledEmbed handle={c.handle} name={c.name} />
            </div>
            <div className={`mt-auto flex items-center justify-between gap-3 border-t p-5 ${dark ? "border-white/10 text-white" : "border-[#185CFF]/10 text-[#185CFF]"}`}>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold uppercase">{c.name}</p>
                <p className={`truncate text-xs ${dark ? "text-white/60" : "text-[#5688FF]"}`}>@{c.handle}</p>
              </div>
              <a
                href={`https://www.instagram.com/${c.handle}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-[#185CFF] px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#5688FF]"
              >
                Ver Instagram
              </a>
            </div>
          </li>
        </Reveal>
      ))}
    </ul>
    </>
  );
}

/** O embed do Instagram quebra abaixo de ~330px: renderiza a 360px e escala para caber no cartão. */
function ScaledEmbed({ handle, name }: { handle: string; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1.4, e.contentRect.width / 360)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="absolute inset-0">
      <iframe
        src={`https://www.instagram.com/${handle}/embed/`}
        title={`Prévia do Instagram de ${name}`}
        loading="lazy"
        scrolling="no"
        style={{ transform: `scale(${scale})` }}
        className="pointer-events-none absolute left-0 top-0 h-[700px] w-[360px] origin-top-left border-0"
      />
    </div>
  );
}
