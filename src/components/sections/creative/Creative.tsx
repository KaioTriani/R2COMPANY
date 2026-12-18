"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { CREATIVE_PROCESS, CREATIVE_SERVICES } from "@/content/brands";
import { PARTNERS_CREATIVE } from "@/content/partners";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Reveal } from "@/components/motion/Reveal";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { Button, Img, useLoaded } from "@/components/ui/primitives";
import { InstagramGrid } from "@/components/ui/InstagramGrid";
import { PartnerMarquee } from "@/components/ui/Partners";

/* ------------------------------------------------------------------ */
/* HERO: tipográfico, só as cores e fontes da marca                    */
/* ------------------------------------------------------------------ */
export function CreativeHero() {
  const loaded = useLoaded();
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-white text-[#185CFF]" aria-labelledby="c-hero">
      {/* grade editorial */}
      <div aria-hidden className="absolute inset-0 container-r2 grid grid-cols-4 md:grid-cols-12">
        {Array.from({ length: 12 }).map((_, k) => (
          <span key={k} className={`border-l border-[#185CFF]/[0.07] ${k > 3 ? "hidden md:block" : ""}`} />
        ))}
      </div>
      {/* faixa azul da identidade */}
      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={loaded ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        className="absolute left-0 top-0 h-2 w-full origin-left bg-[linear-gradient(90deg,#185CFF,#5688FF)]"
      />

      <div className="container-r2 relative z-10 pb-24 pt-36 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.3 }} className="mb-8 flex justify-center">
          <Logo brand="creative" variant="h" className="h-9 md:h-11" color="#185CFF" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#185CFF]/25 px-5 py-2 font-display text-[11px] uppercase tracking-[0.3em] text-[#185CFF]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#185CFF]" /> Especialistas em posicionamento de marca
        </motion.p>
        {loaded ? (
          <h1 id="c-hero" className="mx-auto max-w-[16ch] font-display text-[clamp(2.8rem,8.4vw,9.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.04em]">
            <MaskText text="Posicionando" animateOnMount delay={0.45} className="block text-[#185CFF]" />
            <MaskText text="você e sua marca" animateOnMount delay={0.6} className="block" />
            <MaskText text="no digital." animateOnMount delay={0.75} className="block text-[#5688FF]" />
          </h1>
        ) : (
          <h1 className="invisible text-[clamp(2.8rem,8.4vw,9.4rem)]">Posicionando você e sua marca no digital.</h1>
        )}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 1.1 }}>
          <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-[#5688FF] md:text-xl">
            Estratégia de conteúdo, fotografia, vídeo, design e gestão de redes sociais para empresas e instituições que querem crescer com
            consistência. Primeiro definimos o lugar que a sua marca vai ocupar. Depois, tudo o que ela publica trabalha para chegar lá.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button onClick={() => scrollToTarget("#portfolio")} icon="↓">
              Marcas que posicionamos
            </Button>
            <Button href="/contato?marca=creative" variant="outline">
              Fale com a Creative
            </Button>
          </div>
        </motion.div>
      </div>
      <p className="absolute bottom-8 left-0 right-0 container-r2 hidden justify-between font-display text-[10px] uppercase tracking-[0.3em] text-[#185CFF]/60 md:flex" aria-hidden>
        <span>Posicionamento</span>
        <span>Estratégia</span>
        <span>Conteúdo</span>
        <span>Presença digital</span>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MANIFESTO: palavras acendem conforme o scroll                       */
/* ------------------------------------------------------------------ */
const MANIFESTO =
  "Posicionamento é decidir o lugar que a sua marca ocupa na cabeça das pessoas. Sem ele, cada post é um tiro no escuro. Com ele, cada imagem, vídeo e legenda reforça a mesma ideia. A R2 Creative existe para construir esse lugar.";

function Word({ w, progress, range }: { w: string; progress: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity: o }} className="mr-[0.25em] inline-block">
      {w}
    </motion.span>
  );
}

export function CreativeManifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const words = MANIFESTO.split(" ");
  return (
    <section ref={ref} id="sobre" className="bg-[#185CFF] py-28 text-white md:py-44" aria-labelledby="c-sobre">
      <div className="container-r2 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="eyebrow text-white/70">Sobre a R2 Creative</p>
          <h2 id="c-sobre" className="sr-only">
            Manifesto da R2 Creative
          </h2>
        </div>
        <div className="md:col-span-9">
          <p className="font-display text-[clamp(1.8rem,4.2vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em]" aria-label={MANIFESTO}>
            {reduce
              ? MANIFESTO
              : words.map((w, k) => <Word key={k} w={w} progress={scrollYProgress} range={[k / words.length, (k + 1) / words.length]} />)}
          </p>
          <Reveal className="mt-16 grid gap-8 border-t border-white/25 pt-10 sm:grid-cols-3">
            {[
              ["Especialidade", "Posicionamento de marca como ponto de partida, não como etapa."],
              ["Método", "Estratégia antes da estética. Toda decisão visual tem um porquê."],
              ["Entrega", "Sistemas de marca prontos para viver em qualquer canal."],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-display text-sm uppercase tracking-[0.2em] text-white">{k}</p>
                <p className="mt-3 text-white/80">{v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* SERVIÇOS: índice tipográfico                                        */
/* ------------------------------------------------------------------ */
export function CreativeServices() {
  return (
    <section id="servicos" className="py-28 md:py-40" aria-labelledby="c-serv">
      <div className="container-r2">
        <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-6 text-accent">Serviços</p>
            <h2 id="c-serv" className="font-display text-[clamp(2.4rem,6vw,5.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]">
              <MaskText text="Tudo começa no posicionamento." />
            </h2>
          </div>
        </div>
        <ul>
          {CREATIVE_SERVICES.map((s, k) => (
            <li key={s.title} className="group grid grid-cols-12 items-baseline gap-4 border-t border-line py-7 transition-colors duration-500 last:border-b hover:bg-[#185CFF]/[0.04] md:py-9">
              <span className="col-span-2 font-display text-sm text-muted transition-colors duration-500 group-hover:text-accent md:col-span-1">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="col-span-10 font-display text-[clamp(1.5rem,3.4vw,3rem)] font-semibold uppercase leading-none tracking-tight transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-accent md:col-span-6">
                {s.title}
              </h3>
              <p className="col-span-10 col-start-3 text-[#5688FF] md:col-span-5 md:col-start-8">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function CreativeProcess() {
  return (
    <section className="bg-surface py-28 md:py-36" aria-labelledby="c-proc">
      <div className="container-r2">
        <p className="eyebrow mb-6 text-accent">Processo</p>
        <h2 id="c-proc" className="mb-16 max-w-3xl font-display text-[clamp(2rem,4.4vw,4rem)] font-bold uppercase leading-[0.92] tracking-[-0.02em]">
          Como uma marca vira referência
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {CREATIVE_PROCESS.map((p, k) => (
            <Reveal key={p.step} delay={k * 0.1} className="h-full">
              <li className="group flex h-full min-h-[280px] flex-col bg-surface p-8 transition-colors duration-500 hover:bg-[#185CFF] hover:text-white">
                <span className="font-display text-6xl font-bold text-accent transition-colors group-hover:text-white">{p.step}</span>
                <h3 className="mt-auto font-display text-2xl font-semibold uppercase">{p.title}</h3>
                <p className="mt-3 text-sm text-muted transition-colors group-hover:text-white/80">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function CreativePortfolio() {
  return (
    <section id="portfolio" className="bg-white py-28 md:py-40" aria-labelledby="c-port">
      <div className="container-r2">
        <div className="mb-14 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-6 text-accent">Portfólio</p>
            <h2 id="c-port" className="font-display text-[clamp(2.4rem,6vw,5.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]">
              Marcas que <span className="text-accent">posicionamos</span>
            </h2>
          </div>
          <p className="text-[#5688FF] md:col-span-4">
            Perfis que a R2 Creative cuida ou já cuidou. A prévia mostra os posts mais recentes de cada marca, direto do Instagram.
          </p>
        </div>
        <InstagramGrid />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function CreativePartners() {
  return (
    <section className="border-t border-line py-24 md:py-32" aria-labelledby="c-parc">
      <div className="container-r2">
        <p className="eyebrow mb-6 text-accent">Empresas parceiras</p>
        <h2 id="c-parc" className="mb-12 max-w-4xl font-display text-[clamp(2rem,4.8vw,4.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em]">
          <MaskText text="Marcas que confiam no nosso olhar." />
        </h2>
        <PartnerMarquee partners={PARTNERS_CREATIVE} speed={35} label="Empresas parceiras da R2 Creative" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA final com a equipe                                              */
/* ------------------------------------------------------------------ */
export function CreativeCTA() {
  return (
    <section className="bg-[#185CFF] py-24 text-white md:py-32" aria-labelledby="c-cta">
      <div className="container-r2 grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="order-2 text-center md:order-1 md:col-span-6 md:text-left">
          <p className="eyebrow mb-8 text-white/70">Vamos criar juntos</p>
          <h2 id="c-cta" className="font-display text-[clamp(2.4rem,5.6vw,5.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]">
            <MaskText text="Sua marca merece" className="block" />
            <MaskText text="ser lembrada." className="block" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85 md:mx-0">
              Conte onde sua marca está hoje e onde ela quer chegar. A equipe da R2 Creative desenha o caminho.
            </p>
            <a
              href="/contato?marca=creative"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-9 py-5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#185CFF] transition-colors hover:bg-[#5688FF] hover:text-white"
            >
              Desenvolva seu projeto com a R2 Creative →
            </a>
          </Reveal>
        </div>
        <Reveal className="order-1 md:order-2 md:col-span-5 md:col-start-8">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl ring-1 ring-white/20">
            <Img src="/media/r2/equipe-creative.webp" alt="Equipe da R2 Creative" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-[50%_45%]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
