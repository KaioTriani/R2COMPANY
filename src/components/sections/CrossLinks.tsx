"use client";

import { ACCENT_ON_DARK, BRANDS, SUB_BRANDS, type SubBrandId } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { TLink } from "@/components/motion/Transition";
import { Img } from "@/components/ui/primitives";

/** Links internos entre as marcas + retorno à R2 Company. */
export function BrandCrossLinks({ current }: { current: SubBrandId }) {
  const others = SUB_BRANDS.filter((s) => s !== current);
  return (
    <section className={`border-t border-line py-16 text-white md:py-20 ${current === "creative" ? "bg-[#185CFF]" : "bg-[#04060D]"}`} aria-label="Outras empresas do grupo R2">
      <div className="container-r2">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 text-white/50">Ecossistema R2</p>
            <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold uppercase leading-none">Conheça as outras empresas do grupo</p>
          </div>
          <TLink href="/" className="group flex items-center gap-4 rounded-full border border-white/20 px-5 py-3 transition hover:border-[#185CFF] hover:bg-[#185CFF]">
            <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
            <Logo brand="company" variant="h" className="h-5" color="#FFFFFF" />
          </TLink>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {others.map((s) => (
            <TLink
              key={s}
              href={BRANDS[s].href}
              data-cursor="view"
              data-cursor-label="Entrar"
              className="group relative flex h-56 items-end overflow-hidden rounded-2xl p-6 md:h-72 md:p-8"
            >
              <Img
                src={BRANDS[s].cover.startsWith("/") ? BRANDS[s].cover : `https://images.unsplash.com/${BRANDS[s].cover}`}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="transition-transform duration-[1.6s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 transition group-hover:bg-black/40" />
              <div className="relative flex w-full items-end justify-between gap-4">
                <div>
                  <Logo brand={s} variant="h" className="h-7 md:h-9" color={ACCENT_ON_DARK[s]} />
                  <p className="mt-3 text-sm text-white/70">{BRANDS[s].descriptor}</p>
                </div>
                <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-[-45deg]">
                  →
                </span>
              </div>
            </TLink>
          ))}
        </div>
      </div>
    </section>
  );
}
