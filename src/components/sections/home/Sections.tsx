"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { MEDIA } from "@/content/media";
import { ACCENT_ON_DARK, BRANDS, SUB_BRANDS, type SubBrandId } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Reveal } from "@/components/motion/Reveal";
import { TLink } from "@/components/motion/Transition";
import { Button, Img } from "@/components/ui/primitives";

/* ================================================================== */
/* 02 · ECOSSISTEMA                                                    */
/* ================================================================== */
const ECO: Record<SubBrandId, { headline: string; text: string; image: { src: string; alt: string }; index: string }> = {
  weeding: {
    index: "01",
    headline: "Histórias que merecem ser eternizadas.",
    text: "Fotografia e storymaker para casamentos. Um olhar editorial para o dia mais importante, do making of à última dança.",
    image: MEDIA.r2.wedding,
  },
  sports: {
    index: "02",
    headline: "Marcas que vivem o esporte.",
    text: "Marketing esportivo, produção e ativações que colocam marcas dentro do jogo, ao lado de atletas, clubes e torcidas.",
    image: MEDIA.r2.sports,
  },
  creative: {
    index: "03",
    headline: "Marcas não nascem referências. Elas são construídas.",
    text: "Posicionamento de marca: estratégia, identidade e comunicação para empresas que querem ser reconhecidas e valorizadas.",
    image: MEDIA.r2.creative,
  },
};

export function Ecosystem() {
  const [active, setActive] = useState<SubBrandId>("weeding");
  return (
    <section id="ecossistema" className="relative bg-[#04060D] py-24 text-white md:py-36" aria-labelledby="eco-title">
      <div className="container-r2">
        <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6 flex items-center gap-3 text-[#185CFF]">
              <span className="text-white/40">02</span>
              <span aria-hidden className="h-px w-8 bg-current" />
              Conheça o ecossistema R2
            </p>
            <h2 id="eco-title" className="font-display text-[clamp(2.2rem,5.6vw,5.2rem)] font-semibold uppercase leading-[0.92] tracking-[-0.02em]">
              <MaskText text="Três operações." className="block" />
              <MaskText text="Uma só visão." className="block text-white/35" delay={0.1} />
            </h2>
          </div>
          <Reveal className="md:col-span-5" delay={0.15}>
            <p className="text-lg leading-relaxed text-white/65">
              Cada operação tem como missão e visão entregar, de forma assertiva, o que você deseja. Sem letras miúdas! Práticos e objetivos.
            </p>
          </Reveal>
        </div>

        {/* painéis que expandem: lado a lado no computador, sanfona vertical no celular */}
        <p aria-hidden className="mb-4 font-display text-[10px] uppercase tracking-[0.25em] text-white/40 lg:hidden">Toque em uma empresa para abrir</p>
        <div className="flex h-[84svh] max-h-[760px] min-h-[560px] flex-col gap-3 lg:h-[78vh] lg:max-h-none lg:min-h-[620px] lg:flex-row lg:gap-4">
          {SUB_BRANDS.map((b, i) => {
            const e = ECO[b];
            const isActive = active === b;
            return (
              <Reveal key={b} delay={i * 0.1} className={`relative min-h-0 transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)] ${isActive ? "flex-[4.2] lg:flex-[2.4]" : "flex-[1] lg:flex-[1]"}`}>
                <TLink
                  href={BRANDS[b].href}
                  onMouseEnter={() => setActive(b)}
                  onFocus={() => setActive(b)}
                  onClick={(ev) => {
                    if (!isActive && window.innerWidth < 1024) {
                      ev.preventDefault();
                      setActive(b);
                    }
                  }}
                  data-cursor="view"
                  data-cursor-label="Entrar"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl"
                  aria-label={`Conhecer a ${BRANDS[b].name}: ${BRANDS[b].descriptor}`}
                >
                  <Img src={e.image.src} alt={e.image.alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="transition-transform duration-[1.8s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  <div className={`absolute inset-0 transition-colors duration-700 ${isActive ? "bg-black/35" : "bg-black/30 lg:bg-black/65"}`} />
                  <div
                    className="absolute inset-0 opacity-100 transition-opacity duration-700 group-hover:opacity-100 lg:opacity-0"
                    style={{ background: `linear-gradient(to top, ${b === "weeding" ? "#08225F" : b === "sports" ? "#05070C" : "#0A1230"} 0%, transparent 65%)` }}
                  />
                  <div className={`relative flex items-start justify-between p-5 md:p-8 ${isActive ? "" : "max-lg:hidden"}`}>
                    <span className="font-display text-sm text-white/60">{e.index}</span>
                    <span className="rounded-full border border-white/25 px-3 py-1 font-display text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur">{BRANDS[b].descriptor}</span>
                  </div>
                  <div className={`relative mt-auto p-5 md:p-8 ${isActive ? "" : "max-lg:flex max-lg:h-full max-lg:items-center max-lg:justify-between max-lg:py-0"}`}>
                    <Logo brand={b} variant="stack" className={`mb-5 h-16 md:mb-6 md:h-24 ${isActive ? "" : "max-lg:hidden"}`} color={ACCENT_ON_DARK[b]} />
                    {!isActive && (
                      <span className="flex w-full items-center justify-between lg:hidden">
                        <Logo brand={b} variant="h" className="h-7" color={ACCENT_ON_DARK[b]} />
                        <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white">+</span>
                      </span>
                    )}
                    <div className={`grid transition-[grid-template-rows,opacity] duration-700 ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 max-lg:hidden"}`}>
                      <div className="overflow-hidden">
                        <p className="max-w-xl font-display text-[clamp(1.35rem,2.4vw,2.3rem)] font-semibold uppercase leading-[0.98]">
                          {e.headline}
                        </p>
                        <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-white/75 md:mt-4">{e.text}</p>
                      </div>
                    </div>
                    <span
                      className={`mt-5 inline-flex items-center gap-3 whitespace-nowrap rounded-full px-6 py-3 md:mt-6 ${isActive ? "" : "max-lg:hidden"} font-display text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-transform duration-500 group-hover:translate-x-1`}
                      style={{ background: ACCENT_ON_DARK[b], color: b === "creative" ? "#fff" : "#05070C" }}
                    >
                      Conhecer a {BRANDS[b].short} →
                    </span>
                  </div>
                </TLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* 05 · SOBRE: narrativa guiada pelo scroll                            */
/* ================================================================== */
function Node({ brand, progress, from, to, pos }: { brand: SubBrandId; progress: MotionValue<number>; from: number; to: number; pos: string }) {
  const opacity = useTransform(progress, [from, to], [0, 1]);
  const scale = useTransform(progress, [from, to], [0.7, 1]);
  return (
    <motion.div style={{ opacity, scale }} className={`absolute ${pos} flex w-[30%] max-w-[210px] flex-col items-center gap-3 text-center`}>
      <div className="flex aspect-square w-full items-center justify-center rounded-full border border-white/15 bg-[#0A0F1F]/90 p-[16%] backdrop-blur">
        <Logo brand={brand} variant="stack" className="w-full" color={ACCENT_ON_DARK[brand]} />
      </div>
      <span className="hidden font-display text-[10px] uppercase tracking-[0.22em] text-white/60 sm:block">{BRANDS[brand].descriptor}</span>
    </motion.div>
  );
}

const STEPS = [
  { k: "Visão", t: "Mais do que empresas. Um ecossistema criativo.", d: "A R2 Company nasce da união de especialidades que compartilham uma mesma visão: transformar ideias em experiências e marcas em referências." },
  { k: "Operações", t: "Três especialistas, cada um no seu território.", d: "R2 Wedding no audiovisual de casamentos. R2 Sports no marketing esportivo. R2 Creative no posicionamento de marca." },
  { k: "Conexão", t: "Quando os projetos pedem, as operações se somam.", d: "Uma campanha esportiva pode nascer de uma estratégia da Creative. Um evento pode ganhar a sensibilidade audiovisual da Wedding. Criatividade, produção e estratégia em projetos que geram conexões reais." },
];

export function AboutNarrative() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const line = useTransform(scrollYProgress, [0.38, 0.7], [0, 1]);
  const hub = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);
  const hubScale = useTransform(scrollYProgress, [0.55, 0.75], [0.6, 1]);
  const ring = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const stepIdx = useTransform(scrollYProgress, (v) => (v < 0.33 ? 0 : v < 0.62 ? 1 : 2));
  const ringInner = useTransform(ring, (v) => -v * 0.6);
  const ghost = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const [step, setStep] = useState(0);
  useMotionValueEvent(stepIdx, "change", (v) => setStep(v));

  if (reduce) {
    return (
      <section id="sobre" className="bg-[#04060D] py-24 text-white" aria-labelledby="about-title">
        <div className="container-r2 max-w-4xl">
          <h2 id="about-title" className="font-display text-4xl font-semibold uppercase">Mais do que empresas. Um ecossistema criativo.</h2>
          {STEPS.map((s) => (
            <p key={s.k} className="mt-6 text-lg text-white/70">{s.d}</p>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="sobre" className="relative h-[320vh] bg-[#04060D] text-white" aria-labelledby="about-title">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="container-r2 grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6 flex items-center gap-3 text-[#185CFF]">
              <span className="text-white/40">05</span>
              <span aria-hidden className="h-px w-8 bg-current" />
              Sobre a R2 Company
            </p>
            <h2 id="about-title" className="sr-only">Mais do que empresas. Um ecossistema criativo.</h2>
            <div className="relative min-h-[300px] md:min-h-[340px]">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.k}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: step === i ? 1 : 0, y: step === i ? 0 : step > i ? -30 : 30 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden={step !== i}
                >
                  <p className="font-display text-xs uppercase tracking-[0.3em] text-white/40">
                    0{i + 1} · {s.k}
                  </p>
                  <p className="mt-4 font-display text-[clamp(1.8rem,3.8vw,3.4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em]">{s.t}</p>
                  <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-white/65">{s.d}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 flex gap-2" aria-hidden>
              {STEPS.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${step === i ? "w-10 bg-[#185CFF]" : "w-4 bg-white/20"}`} />
              ))}
            </div>
            <div className="mt-10">
              <Button href="/company" variant="outline">
                Conheça a R2 Company
              </Button>
            </div>
          </div>

          {/* diagrama: três operações conectadas ao grupo */}
          <div className="relative mx-auto aspect-square w-full max-w-[640px] lg:col-span-7">
            <motion.div aria-hidden style={{ rotate: ring }} className="absolute inset-[6%] rounded-full border border-dashed border-white/10" />
            <motion.div aria-hidden style={{ rotate: ringInner }} className="absolute inset-[20%] rounded-full border border-[#185CFF]/20" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
              {[
                [50, 17],
                [19, 74],
                [81, 74],
              ].map(([x, y], i) => (
                <motion.line key={i} x1="50" y1="50" x2={x} y2={y} stroke="#185CFF" strokeWidth="0.35" style={{ pathLength: line }} />
              ))}
              <motion.path d="M50 17 L81 74 L19 74 Z" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="0.25" strokeDasharray="1 1.4" style={{ pathLength: line }} />
            </svg>
            <Node brand="weeding" progress={scrollYProgress} from={0.3} to={0.42} pos="left-1/2 top-[2%] -translate-x-1/2" />
            <Node brand="sports" progress={scrollYProgress} from={0.36} to={0.48} pos="left-[2%] bottom-[6%]" />
            <Node brand="creative" progress={scrollYProgress} from={0.42} to={0.54} pos="right-[2%] bottom-[6%]" />
            <motion.div style={{ opacity: hub, scale: hubScale }} className="absolute left-1/2 top-1/2 flex w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <div className="flex aspect-square w-full items-center justify-center rounded-full bg-[#185CFF] p-[18%] shadow-[0_0_120px_20px_rgba(24,92,255,.35)]">
                <Logo brand="company" variant="stack" className="w-full" color="#FFFFFF" />
              </div>
            </motion.div>
            <motion.p style={{ opacity: ghost }} className="absolute inset-0 flex items-center justify-center text-center font-display text-[clamp(3rem,9vw,7rem)] font-black uppercase leading-none text-white/[0.06]">
              R2
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* 08 · CTA FINAL                                                      */
/* ================================================================== */
export function FinalCTA({
  title = "Seu próximo projeto pode começar aqui.",
  text = "Seja através de uma produção, uma estratégia esportiva ou um novo posicionamento de marca, existe uma R2 preparada para transformar sua ideia em realidade.",
  cta = "Vamos conversar",
  href = "/contato",
  external = false,
  image = MEDIA.production.crewSky,
}: {
  title?: string;
  text?: string;
  cta?: string;
  href?: string;
  external?: boolean;
  image?: { src: string; alt: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.5], [48, 0]);
  const reduce = useReducedMotion();
  return (
    <section ref={ref} className="relative overflow-hidden bg-bg py-6" aria-labelledby="cta-title">
      <motion.div style={reduce ? undefined : { scale, borderRadius: radius }} className="relative mx-auto flex min-h-[72svh] items-center overflow-hidden md:min-h-[90svh]">
        <Img src={image.src} alt={image.alt} fill sizes="100vw" quality={75} />
        <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--bg)_72%,transparent)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-[var(--bg)]/60" />
        <div className="container-r2 relative py-24 text-center">
          <p className="eyebrow mb-8 text-accent">Vamos criar juntos</p>
          <h2 id="cta-title" className="mx-auto max-w-6xl font-display text-[clamp(2.4rem,7.4vw,7.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]">
            <MaskText text={title} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>
            <div className="mt-12 flex justify-center">
              <Button href={href} external={external} className="!px-10 !py-6 !text-sm">
                {cta}
              </Button>
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
