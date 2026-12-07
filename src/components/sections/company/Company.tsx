"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MEDIA } from "@/content/media";
import { ACCENT_ON_DARK, BRANDS, SUB_BRANDS } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { ImageReveal, MaskText, Parallax, Reveal } from "@/components/motion/Reveal";
import { TLink } from "@/components/motion/Transition";
import { Img, useLoaded } from "@/components/ui/primitives";

export function CompanyHero() {
  const loaded = useLoaded();
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44" aria-labelledby="co-hero">
      <div className="container-r2">
        <p className="eyebrow mb-8 text-accent">A R2 Company</p>
        {loaded ? (
          <h1 id="co-hero" className="font-display text-[clamp(2.6rem,8vw,8.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.035em]">
            <MaskText text="Mais do que empresas." animateOnMount delay={0.2} className="block" />
            <MaskText text="Um ecossistema criativo." animateOnMount delay={0.35} className="block text-accent" />
          </h1>
        ) : (
          <h1 className="invisible text-[clamp(2.6rem,8vw,8.4rem)]">Mais do que empresas. Um ecossistema criativo.</h1>
        )}
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.5}>
            <p className="text-xl leading-relaxed text-muted">
              A R2 Company nasce da união de especialidades que compartilham uma mesma visão: transformar ideias em experiências e marcas em
              referências. Através de operações especializadas, conectamos criatividade, produção e estratégia em projetos que geram conexões reais.
            </p>
          </Reveal>
        </div>
      </div>
      <ImageReveal className="mt-16 aspect-[21/9] w-full md:mt-24" delay={0.3}>
        <Parallax speed={0.1} className="absolute inset-0">
          <Img src={MEDIA.production.crewSky.src} alt={MEDIA.production.crewSky.alt} fill priority sizes="100vw" />
        </Parallax>
      </ImageReveal>
    </section>
  );
}

const HISTORY = [
  { k: "Origem", t: "Começamos pela imagem.", d: "A R2 nasce no audiovisual e no social media: produzir, registrar e contar histórias com qualidade de cinema." },
  { k: "Especialização", t: "Cada público pede um olhar.", d: "Casamentos, esporte e marcas exigem linguagens diferentes. Em vez de fazer tudo do mesmo jeito, criamos operações especializadas." },
  { k: "Ecossistema", t: "Três empresas, um padrão.", d: "R2 Weeding, R2 Sports e R2 Creative operam com autonomia e compartilham estrutura, método e régua de qualidade." },
  { k: "Próximo capítulo", t: "Conexões que geram resultado.", d: "Projetos que cruzam as operações: estratégia da Creative, energia da Sports e sensibilidade audiovisual da Weeding." },
];

export function CompanyHistory() {
  return (
    <section className="py-24 md:py-36" aria-labelledby="co-hist">
      <div className="container-r2 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="eyebrow mb-6 text-accent">História</p>
            <h2 id="co-hist" className="font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.92]">
              Como chegamos até aqui
            </h2>
            <p className="mt-6 text-sm text-muted">Texto institucional provisório, a ser validado com a R2.</p>
          </div>
        </div>
        <ol className="relative md:col-span-7 md:col-start-6">
          <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-line" />
          {HISTORY.map((h, k) => (
            <Reveal key={h.k} delay={k * 0.05}>
              <li className="relative pb-16 pl-12 last:pb-0">
                <span aria-hidden className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg" />
                <p className="font-display text-xs uppercase tracking-[0.25em] text-accent">
                  0{k + 1} · {h.k}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,2.6vw,2.4rem)] font-semibold uppercase leading-tight">{h.t}</h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{h.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* estrutura do grupo: rolagem horizontal guiada pelo scroll */
export function CompanyStructure() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.666%"]);
  const panels = SUB_BRANDS.map((s) => ({
    s,
    img: s === "weeding" ? MEDIA.wedding.vineyard : s === "sports" ? MEDIA.sports.nightMatch : MEDIA.studio.photoSet,
    bg: s === "weeding" ? "#08225F" : s === "sports" ? "#05070C" : "#0A1230",
    what:
      s === "weeding"
        ? "Fotografia e storymaker para casamentos. Equipe e linguagem dedicadas ao dia mais importante de cada casal."
        : s === "sports"
          ? "Marketing esportivo. Estratégia, produção e ativação para marcas, atletas, clubes e eventos."
          : "Posicionamento de marca. Estratégia, identidade e comunicação para empresas que querem ser referência.",
    connects:
      s === "weeding" ? "Leva sensibilidade audiovisual para eventos e filmes de marca do grupo." : s === "sports" ? "Leva energia e conteúdo em tempo real para campanhas e ativações." : "Leva estratégia e direção de arte para os projetos das outras operações.",
  }));

  const Panel = ({ p }: { p: (typeof panels)[number] }) => (
    <div className="relative flex h-full w-full shrink-0 items-end overflow-hidden md:w-screen" style={{ background: p.bg }}>
      <div className="absolute inset-0 opacity-50">
        <Img src={p.img.src} alt={p.img.alt} fill sizes="100vw" />
      </div>
      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${p.bg} 15%, transparent 80%)` }} />
      <div className="container-r2 relative grid gap-8 pb-16 pt-40 text-white md:grid-cols-12 md:pb-24">
        <div className="md:col-span-6">
          <Logo brand={p.s} variant="h" className="h-10 md:h-14" color={ACCENT_ON_DARK[p.s]} />
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/80">{p.what}</p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <p className="eyebrow mb-3 text-white/50">Como se conecta ao grupo</p>
          <p className="text-lg text-white/80">{p.connects}</p>
          <TLink href={BRANDS[p.s].href} className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em]" style={{ background: ACCENT_ON_DARK[p.s], color: p.s === "creative" ? "#fff" : "#05070C" }}>
            Entrar na {BRANDS[p.s].short} →
          </TLink>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={ref} className={`relative ${reduce ? "" : "md:h-[300vh]"}`} aria-labelledby="co-est">
      <h2 id="co-est" className="sr-only">
        Estrutura do grupo
      </h2>
      <div className={`${reduce ? "" : "md:sticky md:top-0 md:h-[100svh]"} overflow-hidden`}>
        <div className="pointer-events-none absolute left-0 right-0 top-24 z-10 container-r2 flex items-center justify-between text-white md:top-28">
          <p className="eyebrow">Estrutura do grupo</p>
          <p className="eyebrow text-white/50">R2 Company → 3 operações</p>
        </div>
        <motion.div style={reduce ? undefined : { x }} className="flex h-full flex-col md:w-[300vw] md:flex-row">
          {panels.map((p) => (
            <div key={p.s} className="min-h-[80svh] md:h-full md:min-h-0">
              <Panel p={p} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const PILLARS = [
  { t: "Especialização", d: "Cada operação domina o seu território antes de qualquer coisa." },
  { t: "Padrão de produção", d: "A mesma régua de qualidade em um casamento, um jogo ou uma campanha." },
  { t: "Estratégia", d: "Criatividade com direção: toda entrega responde a um objetivo." },
  { t: "Conexão", d: "Projetos que unem pessoas, marcas e histórias de verdade." },
];

export function CompanyPositioning() {
  return (
    <section className="py-24 md:py-36" aria-labelledby="co-pos">
      <div className="container-r2">
        <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6 text-accent">Posicionamento</p>
            <h2 id="co-pos" className="font-display text-[clamp(2rem,4.8vw,4.4rem)] font-semibold uppercase leading-[0.92]">
              <MaskText text="Transformar ideias em experiências e marcas em referências." />
            </h2>
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, k) => (
            <Reveal key={p.t} delay={k * 0.08} className="h-full">
              <li className="group flex h-full min-h-[240px] flex-col bg-bg p-8 transition-colors duration-500 hover:bg-surface">
                <span className="font-display text-sm text-accent">0{k + 1}</span>
                <h3 className="mt-auto font-display text-2xl font-semibold uppercase">{p.t}</h3>
                <p className="mt-3 text-muted">{p.d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
