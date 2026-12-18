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

const FRONTS = [
  { b: "creative" as const, handle: "@r2.creativee", lead: "Posicionando você e sua marca no digital.", d: "Estratégia de conteúdo, fotografia, vídeo, design e gestão de redes sociais para empresas e instituições que querem crescer com consistência." },
  { b: "sports" as const, handle: "@r2.sportss", lead: "Estratégia e imagem para quem move o esporte.", d: "Comunicação esportiva, cobertura de jogos, bastidores e fortalecimento da marca de clubes, projetos e atletas." },
  { b: "weeding" as const, handle: "@r2.weddingg", lead: "Histórias contadas por imagens.", d: "Registros de casamento com sensibilidade, direção leve e um olhar cinematográfico que atravessa o tempo." },
];

export function CompanyHistory() {
  return (
    <section id="sobre" className="py-24 md:py-36" aria-labelledby="co-hist">
      <div className="container-r2 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="eyebrow mb-6 text-accent">Sobre nós</p>
            <h2 id="co-hist" className="font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.92]">
              Toda história merece ser bem contada
            </h2>
          </div>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted md:text-xl">
            <p className="text-fg">
              Há 6 anos, a gente começou com uma ideia simples: toda marca, projeto ou momento importante tem uma história que merece ser bem contada. O
              nosso trabalho é garantir que ela chegue às pessoas certas, do jeito certo.
            </p>
            <p>
              Sediada em João Pessoa (PB), a R2 Company entrega soluções em comunicação, estratégia e imagem. A gente não acredita em fórmula pronta nem
              em post só para cumprir tabela. Primeiro entendemos quem você é, o seu público e o seu objetivo. Só depois ligamos a câmera, abrimos o
              design e colocamos a estratégia para rodar.
            </p>
            <p>Como atendemos universos muito diferentes, organizamos nossa atuação em três frentes especializadas:</p>
          </Reveal>
          <ul className="mt-12 space-y-4">
            {FRONTS.map((f, k) => (
              <Reveal key={f.b} delay={k * 0.08}>
                <li className="rounded-2xl border border-line bg-surface/60 p-6 md:p-8">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                    <Logo brand={f.b} variant="h" className="h-7 md:h-8" color={ACCENT_ON_DARK[f.b]} />
                    <span className="font-display text-xs uppercase tracking-[0.2em]" style={{ color: ACCENT_ON_DARK[f.b] }}>
                      {f.handle}
                    </span>
                  </div>
                  <p className="font-display text-lg font-semibold uppercase leading-snug md:text-xl">{f.lead}</p>
                  <p className="mt-3 leading-relaxed text-muted">{f.d}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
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

const VALUES = [
  { t: "Estratégia antes da estética", d: "Imagem bonita chama atenção; imagem com propósito constrói marca." },
  { t: "Identidade em primeiro lugar", d: "Cada cliente tem a sua voz. A gente respeita e potencializa isso." },
  { t: "Entrega sem atalho", d: "Técnica, organização e compromisso do planejamento à entrega final." },
  { t: "Parceria de verdade", d: "Comunicação direta, transparente e próxima em cada etapa." },
  { t: "Evolução contínua", d: "O digital muda o tempo todo, e o nosso olhar acompanha esse ritmo para manter cada projeto atual." },
];

export function CompanyPositioning() {
  const big = "font-display text-[clamp(3rem,7vw,6.5rem)] font-bold uppercase leading-[0.85] tracking-[-0.03em] text-accent";
  return (
    <section className="py-24 md:py-36" aria-labelledby="co-pos">
      <div className="container-r2">
        <h2 id="co-pos" className="sr-only">Missão, visão e valores</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-8 md:p-12">
              <h3 className={big}>Missão</h3>
              <p className="mt-10 text-xl leading-relaxed md:text-2xl">
                Transformar estratégia e imagem em presença real, ajudando marcas, projetos esportivos e pessoas a comunicarem quem são com verdade,
                intenção e alto padrão visual.
              </p>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-8 md:p-12">
              <h3 className={big}>Visão</h3>
              <p className="mt-10 text-xl leading-relaxed md:text-2xl">
                Consolidar a R2 Company como referência em comunicação e produção audiovisual na Paraíba e no Nordeste, reconhecida não só pela
                estética do que entrega, mas pelo cuidado com cada identidade e pelo resultado que gera.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-5">
          <div className="rounded-2xl border border-line bg-surface/60 p-8 md:p-12">
            <h3 className={big}>Valores</h3>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {VALUES.map((v, k) => (
                <li key={v.t} className="flex flex-col bg-bg p-6">
                  <span className="font-display text-sm text-accent">0{k + 1}</span>
                  <p className="mt-6 font-display text-lg font-semibold uppercase leading-tight">{v.t}</p>
                  <p className="mt-3 text-muted">{v.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
