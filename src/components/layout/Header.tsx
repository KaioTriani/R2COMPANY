"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ACCENT_ON_DARK, BRANDS, INSTAGRAM, LOGO_COLOR, NAV, SITE, SUB_BRANDS, brandFromPath, whatsappLink } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { TLink } from "@/components/motion/Transition";
import { lockScroll } from "@/components/motion/SmoothScroll";

const ACCENT_ON_LIGHT = { company: "#185CFF", weeding: "#C99A5B", sports: "#FF6200", creative: "#185CFF" } as const;

const SUBNAV = [
  { label: "Sobre", hash: "sobre" },
  { label: "Serviços", hash: "servicos" },
  { label: "Portfólio", hash: "portfolio" },
  { label: "Contato", hash: "contato" },
];

export function Header() {
  const pathname = usePathname();
  const brand = brandFromPath(pathname);
  const isSub = brand !== "company";
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > 300 && v > prev && !open);
  });

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    lockScroll(open);
  }, [open]);

  const b = BRANDS[brand];
  const mainNav = NAV.filter((n) => n.href !== "/");

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[80]"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div
          className={`transition-[background-color,backdrop-filter,border-color] duration-500 border-b ${
            scrolled && !open ? "bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] backdrop-blur-xl border-line" : "border-transparent"
          }`}
        >
          <div className="container-r2 flex h-[72px] items-center gap-6 md:h-[84px]">
            <TLink href={b.href} aria-label={`${b.name}, início`} className="flex items-center">
              <Logo brand={brand} variant="h" className="h-[22px] md:h-[26px]" color={LOGO_COLOR[brand]} />
            </TLink>

            {isSub && (
              <TLink
                href="/"
                className="group hidden items-center gap-2 whitespace-nowrap rounded-full border border-line px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-muted transition hover:border-fg hover:text-fg lg:flex"
              >
                <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">←</span> R2 Company
              </TLink>
            )}

            <span className="flex-1" aria-hidden />
            <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
              {(isSub ? SUBNAV.map((s) => ({ label: s.label, href: `${b.href}#${s.hash}` })) : mainNav).map((n) => {
                const active = !isSub && pathname === n.href;
                return (
                  <TLink
                    key={n.href}
                    href={n.href}
                    className={`group relative px-3 py-2 font-display text-[0.72rem] uppercase tracking-[0.18em] transition-colors ${active ? "text-fg" : "text-muted hover:text-fg"}`}
                  >
                    <span className="relative inline-block overflow-hidden align-bottom">
                      <span className="block transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:-translate-y-full">{n.label}</span>
                      <span aria-hidden className="absolute inset-0 block translate-y-full text-accent transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-y-0">
                        {n.label}
                      </span>
                    </span>
                    {active && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" />}
                  </TLink>
                );
              })}
            </nav>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap rounded-full bg-accent px-5 py-2.5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-on-accent transition hover:brightness-110 md:inline-flex"
            >
              {isSub ? `Fale com a ${b.short}` : "Fale conosco"}
            </a>

            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-r2"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line"
            >
              <span className={`absolute h-px w-5 bg-fg transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-px w-5 bg-fg transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-r2"
            className="fixed inset-0 z-[79] overflow-y-auto bg-bg"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="container-r2 grid min-h-full gap-12 pb-12 pt-28 md:grid-cols-12 md:pt-36">
              <nav aria-label="Menu" className="md:col-span-7">
                <ul>
                  {NAV.map((n, i) => (
                    <li key={n.href} className="overflow-hidden border-b border-line">
                      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.05 }}>
                        <TLink
                          href={n.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-baseline gap-4 py-3 font-display text-[clamp(2rem,6vw,4.2rem)] font-semibold uppercase leading-none tracking-tight transition-colors hover:text-accent"
                        >
                          <span className="font-display text-xs text-muted">0{i + 1}</span>
                          {n.label}
                          <span aria-hidden className="ml-auto text-2xl opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-4">
                            →
                          </span>
                        </TLink>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>
              <motion.aside
                className="flex flex-col gap-10 md:col-span-4 md:col-start-9"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <div>
                  <p className="eyebrow mb-5 text-muted">Empresas do grupo</p>
                  <ul className="space-y-5">
                    {SUB_BRANDS.map((s) => (
                      <li key={s}>
                        <TLink href={BRANDS[s].href} onClick={() => setOpen(false)} className="group block">
                          <Logo brand={s} variant="h" className="h-7 transition-transform duration-500 group-hover:translate-x-2" color={brand === "creative" ? ACCENT_ON_LIGHT[s] : ACCENT_ON_DARK[s]} />
                          <span className="mt-2 block text-sm text-muted">{BRANDS[s].descriptor}</span>
                        </TLink>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="eyebrow mb-4 text-muted">Contato</p>
                  <a className="block hover:text-accent" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                  <a className="block hover:text-accent" href={INSTAGRAM[brand].url} target="_blank" rel="noopener noreferrer">
                    Instagram {INSTAGRAM[brand].handle}
                  </a>
                  <a className="block hover:text-accent" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden className="fixed left-0 right-0 top-0 z-[85] h-[2px] origin-left bg-accent" style={{ scaleX: scrollYProgress }} />;
}

export function WhatsAppFab() {
  const pathname = usePathname();
  const b = BRANDS[brandFromPath(pathname)];
  return (
    <a
      href={whatsappLink(`Olá! Vim pelo site da ${b.name} e quero conversar sobre um projeto.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar com a ${b.name} no WhatsApp`}
      className="fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-10px_rgba(37,211,102,.7)] transition hover:scale-110 md:bottom-8 md:right-8"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41" />
      </svg>
    </a>
  );
}
