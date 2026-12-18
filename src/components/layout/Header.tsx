"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ACCENT_ON_DARK, BRANDS, INSTAGRAM, LOGO_COLOR, NAV, SITE, SUB_BRANDS, brandFromPath, whatsappLink } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { TLink } from "@/components/motion/Transition";
import { lockScroll } from "@/components/motion/SmoothScroll";

const ACCENT_ON_LIGHT = { company: "#185CFF", weeding: "#C99A5B", sports: "#FF6200", creative: "#185CFF" } as const;

const coverSrc = (c: string) => (c.startsWith("/") ? c : `https://images.unsplash.com/${c}?auto=format&fit=crop&w=700&q=70`);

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
    window.dispatchEvent(new CustomEvent("r2:menu", { detail: open }));
  }, [open]);

  useEffect(() => {
    const t = () => setOpen((o) => !o);
    window.addEventListener("r2:menu-toggle", t);
    return () => window.removeEventListener("r2:menu-toggle", t);
  }, []);

  const b = BRANDS[brand];
  const mainNav = NAV.filter((n) => n.href !== "/");

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[80]"
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div
          className={`transition-[background-color,backdrop-filter,border-color] duration-500 border-b ${
            scrolled && !open ? "bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] backdrop-blur-xl border-line" : "border-transparent"
          }`}
        >
          <div className="container-r2 flex h-[72px] items-center gap-3 md:h-[84px] md:gap-6">
            <TLink href={b.href} aria-label={`${b.name}, início`} className="flex items-center">
              <Logo brand={brand} variant="h" className="h-[19px] sm:h-[22px] md:h-[26px]" color={LOGO_COLOR[brand]} />
            </TLink>

            {isSub && (
              <TLink
                href="/"
                className="group hidden items-center gap-2 whitespace-nowrap rounded-full border border-line px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-muted transition hover:border-fg hover:text-fg lg:flex"
              >
                <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">←</span> R2 Company
              </TLink>
            )}

            {isSub && (
              <TLink
                href="/"
                aria-label="Voltar para o site da R2 Company"
                className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-[color-mix(in_srgb,var(--bg)_60%,transparent)] px-2.5 py-1.5 font-display text-[9px] uppercase tracking-[0.16em] text-fg/80 backdrop-blur active:scale-95 lg:hidden"
              >
                <span aria-hidden>←</span> R2 Company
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
            <div className="container-r2 grid min-h-full gap-10 pb-32 pt-24 md:grid-cols-12 md:gap-12 md:pb-12 md:pt-36">
              <nav aria-label="Menu" className="min-w-0 md:col-span-7">
                <ul>
                  {NAV.map((n, i) => (
                    <li key={n.href} className="overflow-hidden border-b border-line">
                      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.05 }}>
                        <TLink
                          href={n.href}
                          onClick={() => setOpen(false)}
                          className={`group flex items-center gap-4 py-3.5 font-display text-[clamp(1.9rem,6vw,4.2rem)] font-semibold uppercase leading-none tracking-tight transition-colors hover:text-accent active:text-accent ${pathname === n.href ? "text-accent" : ""}`}
                        >
                          <span className="font-display text-xs text-muted">0{i + 1}</span>
                          {n.label}
                          <span aria-hidden className="ml-auto flex h-9 w-9 items-center justify-center rounded-full border border-line text-base transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent md:h-auto md:w-auto md:border-0 md:text-2xl md:opacity-0 md:group-hover:bg-transparent md:group-hover:text-accent md:group-hover:opacity-100">
                            →
                          </span>
                        </TLink>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>
              <motion.aside
                className="flex min-w-0 flex-col gap-10 md:col-span-4 md:col-start-9"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div>
                  <p className="eyebrow mb-5 text-muted">Empresas do grupo</p>
                  <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-col md:overflow-visible md:px-0">
                    {SUB_BRANDS.map((s, i) => (
                      <motion.li
                        key={s}
                        className="w-[58%] shrink-0 snap-start md:w-auto"
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.55 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <TLink
                          href={BRANDS[s].href}
                          onClick={() => setOpen(false)}
                          className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl border border-line p-4 active:scale-[0.97] md:aspect-[16/6] md:transition-transform"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={coverSrc(BRANDS[s].cover)}
                            alt=""
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                          <span className="relative">
                            <Logo brand={s} variant="h" className="h-6" color={ACCENT_ON_DARK[s]} />
                            <span className="mt-2 flex items-center justify-between gap-2 text-xs text-white/80">
                              {BRANDS[s].descriptor}
                              <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black">→</span>
                            </span>
                          </span>
                        </TLink>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-4 text-muted">Fale com a gente</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { k: "WhatsApp", href: whatsappLink(), ext: true },
                      { k: "Instagram", href: INSTAGRAM[brand].url, ext: true },
                      { k: "E-mail", href: `mailto:${SITE.email}`, ext: false },
                    ].map((c) => (
                      <a
                        key={c.k}
                        href={c.href}
                        {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-surface/60 px-2 py-4 font-display text-[10px] uppercase tracking-[0.18em] transition active:scale-95 hover:border-accent"
                      >
                        <span aria-hidden className="text-lg text-accent">{c.k === "WhatsApp" ? "●" : c.k === "Instagram" ? "◎" : "✉"}</span>
                        {c.k}
                      </a>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-muted">{INSTAGRAM[brand].handle} · {SITE.email}</p>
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
      className="fixed bottom-5 right-5 z-[70] hidden h-14 w-14 lg:flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-10px_rgba(37,211,102,.7)] transition hover:scale-110 md:bottom-8 md:right-8"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41" />
      </svg>
    </a>
  );
}

const WA_ICON =
  "M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41";

const ICONS: Record<string, string> = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  work: "M4 6h16v12H4zM9 6V4h6v2M4 11h16",
  chat: "M4 5h16v11H8l-4 4z",
};

/** Barra de navegação fixa no celular, no estilo de app. */
export function MobileDock() {
  const pathname = usePathname();
  const brand = brandFromPath(pathname);
  const b = BRANDS[brand];
  const isSub = brand !== "company";
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setMenu(Boolean((e as CustomEvent).detail));
    window.addEventListener("r2:menu", on);
    return () => window.removeEventListener("r2:menu", on);
  }, []);
  const items = [
    { k: "Início", icon: "home", href: b.href, active: pathname === b.href },
    { k: "Empresas", icon: "grid", action: true, active: menu },
    { k: "Portfólio", icon: "work", href: isSub ? `${b.href}#portfolio` : "/portfolio", active: pathname === "/portfolio" },
    { k: "Contato", icon: "chat", href: isSub ? `/contato?marca=${brand}` : "/contato", active: pathname === "/contato" },
  ];
  return (
    <motion.nav
      aria-label="Navegação rápida"
      initial={{ y: 120 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[90] flex items-center gap-2 lg:hidden"
    >
      <div className="flex flex-1 items-center justify-around rounded-full border border-white/10 bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] px-2 py-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl">
        {items.map((it) => {
          const inner = (
            <>
              <span className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ${it.active ? "bg-accent text-on-accent" : "text-fg/80"}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                  <path d={ICONS[it.icon]} />
                </svg>
              </span>
              <span className={`font-display text-[9px] uppercase tracking-[0.14em] ${it.active ? "text-fg" : "text-muted"}`}>{it.k}</span>
            </>
          );
          const cls = "flex min-w-[58px] flex-col items-center gap-0.5 py-0.5 transition-transform active:scale-90";
          return it.action ? (
            <button key={it.k} type="button" onClick={() => window.dispatchEvent(new Event("r2:menu-toggle"))} className={cls} aria-expanded={menu}>
              {inner}
            </button>
          ) : (
            <TLink key={it.k} href={it.href!} className={cls}>
              {inner}
            </TLink>
          );
        })}
      </div>
      <a
        href={whatsappLink(`Olá! Vim pelo site da ${b.name} e quero conversar sobre um projeto.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar com a ${b.name} no WhatsApp`}
        className="relative flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,.8)] transition-transform active:scale-90"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="relative">
          <path d={WA_ICON} />
        </svg>
      </a>
    </motion.nav>
  );
}
