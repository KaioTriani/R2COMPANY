"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { EVENTS, type EventItem } from "@/content/events";
import { PROJECTS, type Project } from "@/content/portfolio";
import { BRANDS, type SubBrandId } from "@/content/site";
import type { Film } from "@/content/brands";
import { EventModal, FilmPlayer, ProjectModal } from "@/components/ui/overlays";
import { FilterTabs, Img } from "@/components/ui/primitives";
import { InstagramGrid } from "@/components/ui/InstagramGrid";
import { CREATIVE_INSTAGRAMS } from "@/content/brands";

const BRAND_FILTERS = [
  { id: "all", label: "Todos" },
  { id: "weeding", label: "Wedding" },
  { id: "sports", label: "Sports" },
  { id: "creative", label: "Creative" },
] as const;
type BrandFilter = (typeof BRAND_FILTERS)[number]["id"];

const BRAND_TAG: Record<SubBrandId, string> = { weeding: "#C99A5B", sports: "#FF6200", creative: "#5688FF" };

/* ------------------------------------------------------------------ */
/* Grade editorial de eventos                                          */
/* ------------------------------------------------------------------ */
const SIZE: Record<EventItem["size"], string> = {
  xl: "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto",
  tall: "md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto",
  wide: "md:col-span-7 aspect-[4/5] md:aspect-auto",
  sm: "md:col-span-5 aspect-[4/5] md:aspect-auto",
};

export function EventsGrid({ limit, initial = "all" }: { limit?: number; initial?: BrandFilter }) {
  const [filter, setFilter] = useState<BrandFilter>(initial);
  const [open, setOpen] = useState<EventItem | null>(null);
  const list = useMemo(() => {
    const l = EVENTS.filter((e) => e.brand !== "creative" && (filter === "all" || e.brand === filter));
    return limit ? l.slice(0, limit) : l;
  }, [filter, limit]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
        <FilterTabs label="Filtrar eventos" options={BRAND_FILTERS as unknown as { id: BrandFilter; label: string }[]} value={filter} onChange={setFilter} />
        <p className="font-display text-xs uppercase tracking-[0.2em] text-muted">{filter === "creative" ? `${limit ? 3 : CREATIVE_INSTAGRAMS.length} marcas atendidas` : `${list.length} registros · datas ilustrativas`}</p>
      </div>
      {filter !== "creative" && (
        <>
        <p aria-hidden className="mb-4 flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.25em] text-muted md:hidden">
        Arraste para o lado <span className="inline-block animate-[nudge_1.6s_ease-in-out_infinite]">→</span>
      </p>
      <motion.ul layout className="swipe-row gap-4 md:grid md:grid-flow-dense md:grid-cols-12 md:auto-rows-[260px] lg:auto-rows-[300px]">
        <AnimatePresence mode="popLayout">
          {list.map((e, i) => (
            <motion.li
              key={e.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
              className={`swipe-item group relative overflow-hidden rounded-2xl bg-surface ${SIZE[e.size]}`}
            >
              <button onClick={() => setOpen(e)} className="absolute inset-0 z-10 text-left" data-cursor="view" data-cursor-label="Abrir" aria-label={`Abrir evento ${e.title}`} />
              <Img src={e.cover.src} alt={e.cover.alt} fill sizes="(max-width: 768px) 100vw, 60vw" className="transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2">
                <span className="rounded-full px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-black" style={{ background: BRAND_TAG[e.brand] }}>
                  {BRANDS[e.brand].name}
                </span>
                <span className="rounded-full border border-white/30 bg-black/30 px-3 py-1 font-display text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
                  {e.category}
                </span>
              </div>
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="mb-2 font-display text-[11px] uppercase tracking-[0.25em] text-white/70">{e.date}</p>
                <h3 className="font-display text-[clamp(1.3rem,2.2vw,2.2rem)] font-semibold uppercase leading-[0.95]">{e.title}</h3>
                <p className="mt-3 max-h-0 max-w-md overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-700 group-hover:max-h-24 group-hover:opacity-100 max-md:max-h-24 max-md:opacity-100">
                  {e.excerpt}
                </p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
        </>
      )}
      {(filter === "creative" || filter === "all") && (
        <div className={filter === "all" ? "mt-16" : ""}>
          {filter === "all" && <p className="eyebrow mb-6 text-[#5688FF]">R2 Creative · marcas que posicionamos</p>}
          <InstagramGrid dark limit={limit ? 3 : undefined} />
        </div>
      )}
      <EventModal event={open} onClose={() => setOpen(null)} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portfólio filtrável (por empresa ou por categoria)                 */
/* ------------------------------------------------------------------ */
export function PortfolioGrid({
  brand,
  categories,
  layout = "editorial",
}: {
  brand?: SubBrandId;
  categories?: string[];
  layout?: "editorial" | "sports" | "creative";
}) {
  const filters = brand
    ? [{ id: "all", label: "Todos" }, ...(categories ?? []).map((c) => ({ id: c, label: c }))]
    : (BRAND_FILTERS as unknown as { id: string; label: string }[]);
  const [filter, setFilter] = useState("all");
  const [project, setProject] = useState<Project | null>(null);
  const [film, setFilm] = useState<Film | null>(null);

  const list = PROJECTS.filter((p) => (brand ? p.brand === brand : p.brand !== "creative")).filter((p) =>
    filter === "all" ? true : brand ? p.category === filter : p.brand === filter,
  );

  const span = (i: number) => {
    if (layout === "creative") return "md:col-span-6 lg:col-span-4 aspect-[4/5]";
    if (layout === "sports") return ["md:col-span-8 aspect-[16/9]", "md:col-span-4 aspect-[3/4] md:aspect-auto", "md:col-span-4 aspect-[3/4]", "md:col-span-4 aspect-[3/4]", "md:col-span-4 aspect-[3/4]"][i % 5];
    return ["md:col-span-8 aspect-[16/10]", "md:col-span-4 aspect-[4/5]", "md:col-span-4 aspect-[4/5]", "md:col-span-4 aspect-[4/5]", "md:col-span-4 aspect-[4/5]", "md:col-span-6 aspect-[4/3]", "md:col-span-6 aspect-[4/3]"][i % 7];
  };

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
        <FilterTabs label={`Filtrar portfólio ${brand ?? "grupo"}`} options={filters} value={filter} onChange={setFilter} />
        {!brand && filter === "creative" ? (
          <p className="font-display text-xs uppercase tracking-[0.2em] text-muted">{CREATIVE_INSTAGRAMS.length} marcas atendidas</p>
        ) : (
          !list.every((p) => p.official) && <p className="font-display text-xs uppercase tracking-[0.2em] text-muted">Projetos demonstrativos</p>
        )}
      </div>
      {(brand || filter !== "creative") && (
      <motion.ul layout className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
              className={`group relative ${span(i)}`}
            >
              <button onClick={() => (p.youtubeId ? setFilm({ id: p.id, title: p.title, subtitle: p.category, duration: "", frames: [p.cover], youtubeId: p.youtubeId }) : setProject(p))} className="absolute inset-0 z-10" aria-label={`Ver projeto ${p.title}`} data-cursor={p.hasFilm ? "play" : "view"} data-cursor-label={p.hasFilm ? "Play" : "Ver"} />
              <div className={`relative h-full w-full overflow-hidden bg-surface ${layout === "creative" ? "rounded-none" : "rounded-2xl"} ${layout === "sports" ? "[clip-path:polygon(0_0,100%_0,100%_calc(100%-28px),calc(100%-28px)_100%,0_100%)]" : ""}`}>
                <Img
                  src={p.cover.src}
                  alt={p.cover.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className={`transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.07] ${layout === "sports" ? "group-hover:[animation:kenburns_6s_linear_infinite_alternate]" : ""}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                {p.hasFilm && (
                  <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" style={{ animation: "blink 1.2s steps(1) infinite" }} /> {p.youtubeId ? "Vídeo" : "Filme"}
                  </span>
                )}
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="mb-2 font-display text-[10px] uppercase tracking-[0.25em] text-white/70">
                      {!brand && `${BRANDS[p.brand].name} · `}
                      {p.category}
                    </p>
                    <h3 className="font-display text-[clamp(1.4rem,2.6vw,2.6rem)] font-semibold uppercase leading-[0.92]">{p.title}</h3>
                  </div>
                  <span aria-hidden className="flex h-11 w-11 shrink-0 translate-y-3 items-center justify-center rounded-full bg-white text-black max-lg:translate-y-0 max-lg:opacity-100 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    ↗
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      )}
      {!brand && (filter === "creative" || filter === "all") && (
        <div className={filter === "all" ? "mt-16" : ""}>
          {filter === "all" && <p className="eyebrow mb-6 text-[#5688FF]">R2 Creative · marcas que posicionamos</p>}
          <InstagramGrid dark />
        </div>
      )}
      <ProjectModal project={project} onClose={() => setProject(null)} onFilm={(f) => setFilm(f)} />
      <FilmPlayer film={film} onClose={() => setFilm(null)} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Faixa tipográfica gigante em movimento                              */
/* ------------------------------------------------------------------ */
export function TypeMarquee({
  words,
  className = "",
  outline = false,
  speed = 40,
  starClassName = "text-accent",
}: {
  words: string[];
  className?: string;
  outline?: boolean;
  speed?: number;
  starClassName?: string;
}) {
  const row = [...words, ...words];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <div className="inline-flex w-max" style={{ animation: `marquee ${speed}s linear infinite` }}>
        {[0, 1].map((k) => (
          <span key={k} className="inline-flex">
            {row.map((w, i) => (
              <span key={i} className={`mx-6 font-display font-black uppercase tracking-tight ${outline && i % 2 ? "text-outline" : ""}`}>
                {w}
                <span className={`mx-6 ${starClassName}`}>✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
