"use client";

import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { lockScroll } from "@/components/motion/SmoothScroll";
import { useIsClient } from "@/lib/hooks";
import type { MediaItem } from "@/content/media";
import type { Film } from "@/content/brands";
import type { Project } from "@/content/portfolio";
import type { EventItem } from "@/content/events";
import { BRANDS } from "@/content/site";
import { Img, DemoNote, Button } from "./primitives";

/* ------------------------------------------------------------------ */
/* Modal base: portal, ESC, foco, trava de scroll                       */
/* ------------------------------------------------------------------ */
export function Modal({
  open,
  onClose,
  children,
  label,
  variant = "sheet",
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  label: string;
  variant?: "sheet" | "full";
}) {
  const mounted = useIsClient();
  const panel = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      // com modais empilhados, só o do topo responde ao teclado
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (panel.current && dialogs.length && !dialogs[dialogs.length - 1].contains(panel.current)) return;
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    setTimeout(() => panel.current?.querySelector<HTMLElement>("[data-autofocus], button")?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      lastFocus.current?.focus?.();
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
          <motion.div
            ref={panel}
            data-lenis-prevent
            className={
              variant === "full"
                ? "absolute inset-0 overflow-y-auto"
                : "absolute inset-x-0 bottom-0 top-[4vh] overflow-y-auto rounded-t-[28px] bg-bg text-fg md:inset-x-[3vw] md:top-[5vh]"
            }
            initial={variant === "full" ? { opacity: 0, scale: 0.98 } : { y: "100%" }}
            animate={variant === "full" ? { opacity: 1, scale: 1 } : { y: 0 }}
            exit={variant === "full" ? { opacity: 0, scale: 0.98 } : { y: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function CloseBtn({ onClose, className = "" }: { onClose: () => void; className?: string }) {
  return (
    <button
      onClick={onClose}
      data-autofocus
      aria-label="Fechar"
      className={`group flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur transition hover:bg-white hover:text-black ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="transition-transform duration-500 group-hover:rotate-90">
        <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Lightbox com navegação por teclado e swipe                          */
/* ------------------------------------------------------------------ */
export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: (MediaItem & { category?: string })[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const open = index !== null;
  const i = index ?? 0;
  const go = useCallback((d: number) => onIndex((i + d + items.length) % items.length), [i, items.length, onIndex]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, go]);
  const item = items[i];
  return (
    <Modal open={open} onClose={onClose} label="Galeria de fotos" variant="full">
      <div className="relative flex h-full flex-col text-white">
        <div className="flex items-center justify-between p-4 md:p-6">
          <p className="font-display text-sm tracking-[0.2em]">
            {String(i + 1).padStart(2, "0")} <span className="opacity-40">/ {String(items.length).padStart(2, "0")}</span>
            {item?.category && <span className="ml-4 opacity-60">{item.category}</span>}
          </p>
          <CloseBtn onClose={onClose} />
        </div>
        <div className="relative flex-1">
          <AnimatePresence mode="popLayout" initial={false}>
            {item && (
              <motion.div
                key={item.src}
                className="absolute inset-0 px-4 md:px-24"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
              >
                <div className="relative h-full w-full">
                  <Img src={item.src} alt={item.alt} fill sizes="100vw" quality={85} className="!object-contain" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 transition hover:bg-white hover:text-black md:flex">
            ←
          </button>
          <button onClick={() => go(1)} aria-label="Próxima foto" className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 transition hover:bg-white hover:text-black md:flex">
            →
          </button>
        </div>
        <p className="p-4 text-center text-sm text-white/60 md:p-6">{item?.alt}</p>
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-5 md:justify-center">
          {items.map((it, k) => (
            <button
              key={it.src + k}
              onClick={() => onIndex(k)}
              aria-label={`Ver foto ${k + 1}`}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md transition ${k === i ? "opacity-100 ring-2 ring-white" : "opacity-40 hover:opacity-80"}`}
            >
              <Img src={it.src} alt="" fill sizes="80px" />
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* Player de filmes                                                    */
/* Com `videoSrc`, toca o vídeo real. Sem ele, toca um storyboard      */
/* cinematográfico com as imagens do projeto (modo demonstrativo).     */
/* ------------------------------------------------------------------ */
export function FilmPlayer({ film, onClose }: { film: Film | null; onClose: () => void }) {
  const open = !!film;
  const [playing, setPlaying] = useState(true);
  const [t, setT] = useState(0);
  const total = 4000 * (film?.frames.length ?? 1);
  const last = useRef(0);

  const [prevId, setPrevId] = useState(film?.id);
  if (prevId !== film?.id) {
    setPrevId(film?.id);
    setT(0);
    setPlaying(true);
  }

  useEffect(() => {
    if (!open || !playing || film?.videoSrc || film?.youtubeId) return;
    let raf = 0;
    last.current = performance.now();
    const loop = (now: number) => {
      const dt = now - last.current;
      last.current = now;
      setT((v) => (v + dt) % total);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [open, playing, total, film?.videoSrc, film?.youtubeId]);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const frameIdx = film ? Math.floor(t / 4000) % film.frames.length : 0;
  const fmt = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };

  return (
    <Modal open={open} onClose={onClose} label={film ? `Filme ${film.title}` : "Filme"} variant="full">
      {film && (
        <div className="flex h-full flex-col items-center justify-center p-3 text-white md:p-10">
          <div className="mb-4 flex w-full max-w-6xl items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg uppercase tracking-wide md:text-2xl">{film.title}</p>
              <p className="text-sm text-white/60">{film.subtitle}</p>
            </div>
            <CloseBtn onClose={onClose} />
          </div>
          <div className="relative aspect-video w-full max-w-6xl overflow-hidden rounded-xl bg-black">
            {film.youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
                title={film.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            ) : film.videoSrc ? (
              <video src={film.videoSrc} controls autoPlay playsInline className="h-full w-full" />
            ) : (
              <>
                {film.frames.map((f, i) => (
                  <div
                    key={f.src + i}
                    className="absolute inset-0 transition-opacity duration-[1200ms]"
                    style={{ opacity: i === frameIdx ? 1 : 0 }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{ animation: i === frameIdx ? "kenburns 5s linear forwards" : undefined, animationPlayState: playing ? "running" : "paused" }}
                    >
                      <Img src={f.src} alt={f.alt} fill sizes="(max-width: 1200px) 100vw, 1200px" quality={80} />
                    </div>
                  </div>
                ))}
                {/* letterbox */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[7%] bg-black" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[7%] bg-black" />
                <button
                  className="absolute inset-0"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pausar" : "Reproduzir"}
                  data-cursor="play"
                  data-cursor-label={playing ? "Pause" : "Play"}
                />
                <div className="pointer-events-none absolute left-4 top-[9%] flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.25em] text-white/80">
                  <span className="h-2 w-2 rounded-full bg-red-500" style={{ animation: playing ? "blink 1s steps(1) infinite" : undefined }} />
                  Prévia demonstrativa · filme oficial em breve
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-10">
                  <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pausar" : "Reproduzir"} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                    {playing ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" /></svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
                    )}
                  </button>
                  <div
                    className="relative h-1 flex-1 cursor-pointer rounded bg-white/20"
                    onClick={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      setT(((e.clientX - r.left) / r.width) * total);
                    }}
                    role="slider"
                    aria-label="Linha do tempo"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round((t / total) * 100)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") setT((v) => Math.min(total - 1, v + 2000));
                      if (e.key === "ArrowLeft") setT((v) => Math.max(0, v - 2000));
                    }}
                  >
                    <div className="absolute inset-y-0 left-0 rounded bg-accent" style={{ width: `${(t / total) * 100}%` }} />
                  </div>
                  <span className="font-display text-xs tabular-nums text-white/80">
                    {fmt(t)} / {fmt(total)}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* Apresentação individual de projeto                                  */
/* ------------------------------------------------------------------ */
export function ProjectModal({
  project,
  onClose,
  onFilm,
}: {
  project: Project | null;
  onClose: () => void;
  onFilm?: (f: Film) => void;
}) {
  const b = project ? BRANDS[project.brand] : null;
  return (
    <Modal open={!!project} onClose={onClose} label={project ? `Projeto ${project.title}` : "Projeto"}>
      {project && b && (
        <article data-brand={project.brand} className="min-h-full bg-bg text-fg">
          <div className="relative h-[62vh] min-h-[360px] overflow-hidden">
            <Img src={project.cover.src} alt={project.cover.alt} fill priority sizes="100vw" quality={82} />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[color-mix(in_srgb,var(--bg)_30%,transparent)] to-transparent" />
            <CloseBtn onClose={onClose} className="absolute right-4 top-4 md:right-6 md:top-6" />
            <div className="absolute bottom-0 left-0 right-0 container-r2 pb-8">
              <p className="eyebrow mb-4 text-accent">
                {b.name} · {project.category}
                {project.year ? ` · ${project.year}` : ""}
              </p>
              <h2 className="font-display text-[clamp(2.4rem,7vw,6rem)] font-semibold uppercase leading-[0.9] tracking-[-0.02em]">{project.title}</h2>
            </div>
          </div>
          <div className="container-r2 grid gap-10 py-14 md:grid-cols-12">
            <aside className="md:col-span-4">
              <dl className="space-y-6 border-t border-line pt-6 text-sm">
                <div>
                  <dt className="eyebrow mb-2 text-muted">Marca</dt>
                  <dd className="text-base">{project.client}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-2 text-muted">Operação</dt>
                  <dd className="text-base">{b.name}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-2 text-muted">Categoria</dt>
                  <dd className="text-base">{project.category}</dd>
                </div>
              </dl>
              {!project.official && <DemoNote className="mt-8">Projeto demonstrativo</DemoNote>}
            </aside>
            <div className="space-y-10 md:col-span-8">
              {[
                ["Objetivo", project.objective],
                ["Conceito criativo", project.concept],
                ["Entrega", project.outcome],
              ].map(([k, v]) => (
                <section key={k} className="border-t border-line pt-6">
                  <h3 className="eyebrow mb-4 text-accent">{k}</h3>
                  <p className="text-[clamp(1.15rem,2vw,1.6rem)] leading-snug">{v}</p>
                </section>
              ))}
              {project.hasFilm && onFilm && (
                <Button
                  variant="outline"
                  icon="▶"
                  onClick={() =>
                    onFilm({ id: project.id, title: project.title, subtitle: project.youtubeId ? project.category : `${project.category} · prévia`, duration: "", frames: project.images, youtubeId: project.youtubeId })
                  }
                >
                  Assistir ao filme
                </Button>
              )}
            </div>
          </div>
          <div className="container-r2 grid gap-4 pb-20 md:grid-cols-2">
            {project.images.map((im, k) => (
              <div key={im.src + k} className={`relative overflow-hidden rounded-2xl bg-surface ${k === 0 ? "md:col-span-2 aspect-[21/9]" : "aspect-[4/3]"}`}>
                <Img src={im.src} alt={im.alt} fill sizes="(max-width: 768px) 100vw, 50vw" quality={80} className="transition-transform duration-[1.6s] hover:scale-105" />
              </div>
            ))}
          </div>
        </article>
      )}
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* Detalhe de evento                                                   */
/* ------------------------------------------------------------------ */
export function EventModal({ event, onClose }: { event: EventItem | null; onClose: () => void }) {
  const b = event ? BRANDS[event.brand] : null;
  return (
    <Modal open={!!event} onClose={onClose} label={event ? `Evento ${event.title}` : "Evento"}>
      {event && b && (
        <article data-brand={event.brand} className="min-h-full bg-bg text-fg">
          <div className="relative h-[55vh] min-h-[320px] overflow-hidden">
            <Img src={event.cover.src} alt={event.cover.alt} fill sizes="100vw" quality={82} />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] to-transparent" />
            <CloseBtn onClose={onClose} className="absolute right-4 top-4 md:right-6 md:top-6" />
            <div className="absolute bottom-0 left-0 right-0 container-r2 pb-8">
              <p className="eyebrow mb-3 text-accent">
                {b.name} · {event.category}
              </p>
              <h2 className="font-display text-[clamp(2.2rem,6vw,5rem)] font-semibold uppercase leading-[0.92]">{event.title}</h2>
            </div>
          </div>
          <div className="container-r2 grid gap-10 py-12 md:grid-cols-12">
            <dl className="space-y-5 text-sm md:col-span-4">
              <div className="border-t border-line pt-4">
                <dt className="eyebrow mb-1 text-muted">Data ilustrativa</dt>
                <dd>{event.date}</dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="eyebrow mb-1 text-muted">Local</dt>
                <dd>{event.location}</dd>
              </div>
              <DemoNote>Evento demonstrativo</DemoNote>
            </dl>
            <p className="text-[clamp(1.1rem,1.8vw,1.45rem)] leading-relaxed md:col-span-8">{event.body}</p>
          </div>
          <div className="container-r2 grid grid-cols-2 gap-3 pb-16 md:grid-cols-4">
            {event.gallery.map((g, k) => (
              <div key={g.src + k} className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface">
                <Img src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            ))}
          </div>
        </article>
      )}
    </Modal>
  );
}
