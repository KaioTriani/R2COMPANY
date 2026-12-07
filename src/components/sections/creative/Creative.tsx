"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, type MouseEvent } from "react";
import { MEDIA } from "@/content/media";
import { CREATIVE_PROCESS, CREATIVE_SERVICES } from "@/content/brands";
import { PARTNERS_CREATIVE } from "@/content/partners";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Reveal } from "@/components/motion/Reveal";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { Button, DemoNote, Img, useLoaded } from "@/components/ui/primitives";
import { PartnerMarquee } from "@/components/ui/Partners";
import { PortfolioGrid } from "@/components/sections/shared";

/* ------------------------------------------------------------------ */
/* HERO: composição editorial com imagens flutuantes                   */
/* ------------------------------------------------------------------ */
const FLOAT = [
  { m: MEDIA.studio.photoSet, cls: "left-[4%] top-[18%] w-[22vw] max-w-[300px] aspect-[3/4]", depth: 30, delay: 0.5 },
  { m: MEDIA.studio.mural, cls: "right-[6%] top-[14%] w-[18vw] max-w-[260px] aspect-square", depth: -40, delay: 0.65 },
  { m: MEDIA.production.cinemaCam, cls: "right-[14%] bottom-[10%] w-[24vw] max-w-[340px] aspect-[4/3]", depth: 55, delay: 0.8 },
  { m: MEDIA.studio.magazines, cls: "left-[16%] bottom-[8%] w-[14vw] max-w-[200px] aspect-[3/4]", depth: -25, delay: 0.95 },
];

function Floating({ f, mx, my, loaded }: { f: (typeof FLOAT)[number]; mx: MotionValue<number>; my: MotionValue<number>; loaded: boolean }) {
  const x = useTransform(mx, (v) => v * f.depth);
  const y = useTransform(my, (v) => v * f.depth);
  return (
    <motion.div style={{ x, y }} className={`absolute hidden md:block ${f.cls}`}>
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={loaded ? { clipPath: "inset(0% 0 0 0)" } : {}}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1], delay: f.delay }}
        className="relative h-full w-full overflow-hidden shadow-[0_30px_60px_-30px_rgba(10,18,48,.45)]"
      >
        <Img src={f.m.src} alt={f.m.alt} fill sizes="25vw" />
      </motion.div>
    </motion.div>
  );
}

export function CreativeHero() {
  const loaded = useLoaded();
  const reduce = useReducedMotion();
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const move = (e: MouseEvent) => {
    if (reduce) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };
  return (
    <section onMouseMove={move} className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#F4F5F8] text-[#0A1230]" aria-labelledby="c-hero">
      {/* grade editorial */}
      <div aria-hidden className="absolute inset-0 container-r2 grid grid-cols-4 md:grid-cols-12">
        {Array.from({ length: 12 }).map((_, k) => (
          <span key={k} className={`border-l border-[#0A1230]/[0.06] ${k > 3 ? "hidden md:block" : ""}`} />
        ))}
      </div>
      {FLOAT.map((f) => (
        <Floating key={f.m.src} f={f} mx={mx} my={my} loaded={loaded} />
      ))}

      <div className="container-r2 relative z-10 pt-28 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.3 }} className="mb-10 flex justify-center">
          <Logo brand="creative" variant="h" className="h-8 md:h-10" color="#185CFF" />
        </motion.div>
        {loaded ? (
          <h1 id="c-hero" className="mx-auto max-w-[14ch] font-display text-[clamp(3rem,9.6vw,10.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em]">
            <MaskText text="Criatividade" animateOnMount delay={0.45} className="block" />
            <MaskText text="que constrói" animateOnMount delay={0.6} className="block text-[#185CFF]" />
            <MaskText text="marcas." animateOnMount delay={0.75} className="block" />
          </h1>
        ) : (
          <h1 className="invisible text-[clamp(3rem,9.6vw,10.5rem)]">Criatividade que constrói marcas.</h1>
        )}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 1.1 }}>
          <p className="mx-auto mt-10 max-w-xl text-lg leading-relaxed text-[#0A1230]/70">
            Posicionamento de marca, estratégia e comunicação para empresas que desejam ser reconhecidas e valorizadas.
          </p>
          <div className="mt-10 flex justify-center">
            <Button onClick={() => scrollToTarget("#portfolio")} icon="↓">
              Explore nosso universo
            </Button>
          </div>
        </motion.div>
      </div>
      <p className="absolute bottom-8 left-0 right-0 container-r2 hidden justify-between font-display text-[10px] uppercase tracking-[0.3em] text-[#0A1230]/50 md:flex" aria-hidden>
        <span>Estratégia</span>
        <span>Identidade</span>
        <span>Campanha</span>
        <span>Conteúdo</span>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MANIFESTO: palavras acendem conforme o scroll                       */
/* ------------------------------------------------------------------ */
const MANIFESTO =
  "Marcas não nascem referências. Elas são construídas com clareza sobre quem são, coragem para ocupar um território e consistência em cada detalhe. A R2 Creative existe para fazer essa construção acontecer.";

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
    <section ref={ref} id="sobre" className="bg-[#0A1230] py-28 text-white md:py-44" aria-labelledby="c-sobre">
      <div className="container-r2 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="eyebrow text-[#5688FF]">Sobre a R2 Creative</p>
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
          <Reveal className="mt-16 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-3">
            {[
              ["Especialidade", "Posicionamento de marca como ponto de partida, não como etapa."],
              ["Método", "Estratégia antes da estética. Toda decisão visual tem um porquê."],
              ["Entrega", "Sistemas de marca prontos para viver em qualquer canal."],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-display text-sm uppercase tracking-[0.2em] text-[#5688FF]">{k}</p>
                <p className="mt-3 text-white/70">{v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* SERVIÇOS: índice com imagem que segue o cursor                      */
/* ------------------------------------------------------------------ */
export function CreativeServices() {
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 25 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 25 });
  const move = (e: MouseEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };
  return (
    <section id="servicos" className="py-28 md:py-40" aria-labelledby="c-serv">
      <div className="container-r2">
        <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-6 text-accent">Serviços</p>
            <h2 id="c-serv" className="font-display text-[clamp(2.4rem,6vw,5.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]">
              <MaskText text="Do posicionamento à última peça." />
            </h2>
          </div>
          <div className="md:col-span-4 md:text-right">
            <DemoNote>Apresentação ilustrativa até confirmação do escopo</DemoNote>
          </div>
        </div>
        <div ref={box} onMouseMove={move} onMouseLeave={() => setHover(null)} className="relative">
          <ul>
            {CREATIVE_SERVICES.map((s, k) => (
              <li key={s.title} onMouseEnter={() => setHover(k)} className="group grid grid-cols-12 items-baseline gap-4 border-t border-line py-7 last:border-b md:py-9">
                <span className="col-span-2 font-display text-sm text-muted md:col-span-1">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="col-span-10 font-display text-[clamp(1.5rem,3.4vw,3rem)] font-semibold uppercase leading-none tracking-tight transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-accent md:col-span-6">
                  {s.title}
                </h3>
                <p className="col-span-10 col-start-3 text-muted md:col-span-5 md:col-start-8">{s.text}</p>
              </li>
            ))}
          </ul>
          <motion.div
            aria-hidden
            style={{ x, y, translateX: "-50%", translateY: "-50%" }}
            animate={{ opacity: hover === null ? 0 : 1, scale: hover === null ? 0.6 : 1 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute left-0 top-0 hidden aspect-[4/5] w-60 overflow-hidden md:block"
          >
            {CREATIVE_SERVICES.map((s, k) => (
              <div key={s.title} className="absolute inset-0 transition-opacity duration-300" style={{ opacity: hover === k ? 1 : 0 }}>
                <Img src={s.image.src} alt="" fill sizes="240px" />
              </div>
            ))}
          </motion.div>
        </div>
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
    <section id="portfolio" className="py-28 md:py-40" aria-labelledby="c-port">
      <div className="container-r2">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-6 text-accent">Portfólio</p>
            <h2 id="c-port" className="font-display text-[clamp(2.4rem,6vw,5.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]">
              Projetos <span className="text-accent">selecionados</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted">Abra cada projeto para ver objetivo, conceito criativo, imagens e entregas.</p>
        </div>
        <PortfolioGrid brand="creative" layout="creative" categories={["Branding", "Identidade visual", "Campanha", "Fotografia publicitária", "Produção audiovisual", "Materiais gráficos"]} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function CreativePartners() {
  return (
    <section className="border-t border-line py-24 md:py-32" aria-labelledby="c-parc">
      <div className="container-r2">
        <p className="eyebrow mb-6 text-accent">Marcas parceiras</p>
        <h2 id="c-parc" className="mb-12 max-w-4xl font-display text-[clamp(2rem,4.8vw,4.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em]">
          <MaskText text="Boas ideias conectam grandes marcas." />
        </h2>
        <PartnerMarquee partners={PARTNERS_CREATIVE} speed={35} label="Marcas parceiras da R2 Creative (demonstrativas)" />
      </div>
    </section>
  );
}
