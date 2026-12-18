"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MEDIA } from "@/content/media";
import { ACCENT_ON_DARK, BRANDS, SUB_BRANDS, type SubBrandId } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { MaskText } from "@/components/motion/Reveal";
import { TLink } from "@/components/motion/Transition";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { Button, Img, useLoaded } from "@/components/ui/primitives";

/** Sequências de imagem de cada operação: só as fotos oficiais da R2. */
const REELS: Record<SubBrandId, { src: string; alt: string }[]> = {
  weeding: [MEDIA.r2.wedding, MEDIA.r2.wedding2],
  sports: [MEDIA.r2.sports, MEDIA.r2.sports2],
  creative: [MEDIA.r2.creative, MEDIA.r2.creative2],
};

/** Chamada de cada frente na primeira dobra (texto do cliente). */
const PITCH: Record<SubBrandId, string> = {
  weeding: "Está precisando de fotografia ou storymaker pro casamento?",
  sports: "A casa do marketing esportivo.",
  creative: "Sua empresa precisa de posicionamento de marca.",
};

function useTimecode(active: boolean) {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const id = setInterval(() => {
      const ms = performance.now() - start;
      const f = Math.floor((ms / 1000) * 24) % 24;
      const s = Math.floor(ms / 1000);
      setTc(`00:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:${String(f).padStart(2, "0")}`);
    }, 1000 / 24);
    return () => clearInterval(id);
  }, [active]);
  return tc;
}

export function HomeHero() {
  const loaded = useLoaded();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);
  const [focus, setFocus] = useState<SubBrandId | null>(null);
  const tc = useTimecode(loaded && !reduce);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), 4200);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#04060D] text-white" aria-labelledby="hero-title">
      {/* tríptico: uma coluna por empresa */}
      {/* celular: fotos em tela cheia, estilo stories */}
      <MobileReel tick={tick} loaded={loaded} reduce={!!reduce} />
      <motion.div style={{ y: reduce ? 0 : bgY }} className="absolute inset-0 hidden grid-cols-3 md:grid">
        {SUB_BRANDS.map((b, col) => {
          const reel = REELS[b];
          const current = (tick + col) % reel.length;
          return (
            <motion.div
              key={b}
              className="relative overflow-hidden border-r border-white/5 last:border-r-0"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={loaded ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
              transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.1 + col * 0.12 }}
            >
              {reel.map((m, i) => (
                <div key={m.src} className="absolute inset-0 transition-opacity duration-[1600ms]" style={{ opacity: i === current ? 1 : 0 }}>
                  <div className="absolute inset-0" style={{ animation: !reduce && i === current ? "kenburns 9s linear forwards" : undefined }}>
                    <Img src={m.src} alt={m.alt} fill priority={i === 0} sizes="34vw" quality={70} />
                  </div>
                </div>
              ))}
              <div
                className="absolute inset-0 transition-[background-color] duration-700"
                style={{ backgroundColor: focus === null ? "rgba(4,6,13,.62)" : focus === b ? "rgba(4,6,13,.25)" : "rgba(4,6,13,.85)" }}
              />
              <span className="absolute bottom-[22%] left-1/2 hidden -translate-x-1/2 font-display text-[10px] uppercase tracking-[0.3em] text-white/50 md:block">
                {BRANDS[b].short}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* grade técnica e vinheta */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(4,6,13,.85)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(24,92,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(24,92,255,.7)_1px,transparent_1px)] [background-size:120px_120px]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#04060D] to-transparent" />

      {/* HUD de câmera */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.2, duration: 1 }}
        className="pointer-events-none absolute inset-x-0 top-[96px] hidden container-r2 justify-between font-display text-[10px] uppercase tracking-[0.3em] text-white/60 md:flex"
      >
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#185CFF]" style={{ animation: "blink 1.4s steps(1) infinite" }} /> REC · R2 Company
        </span>
        <span className="tabular-nums">{tc}</span>
      </motion.div>

      <motion.div style={{ opacity: reduce ? 1 : fade }} className="container-r2 relative z-10 mt-auto flex flex-col pb-10 pt-36 md:pb-14">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.5 }} className="mb-8 flex items-center gap-4">
          <Logo brand="company" variant="stack" className="h-14 md:h-16" color="#FFFFFF" />
          <span className="h-10 w-px bg-white/25" />
          <p className="max-w-[18rem] text-sm leading-snug text-white/70">Uma produtora especializada em 3 operações diferentes.</p>
        </motion.div>

        {loaded && (
          <h1 id="hero-title" className="font-display text-[clamp(2.5rem,11.5vw,3.6rem)] md:text-[clamp(1.9rem,6.6vw,7.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.035em]">
            <MaskText text="Uma nova companhia." animateOnMount delay={0.55} className="block" />
            <MaskText text="Diferentes mercados." animateOnMount delay={0.7} className="block text-[#185CFF]" />
            <MaskText text="Uma só identidade." animateOnMount delay={0.85} className="block" />
          </h1>
        )}
        {!loaded && (
          <h1 className="invisible font-display text-[clamp(2.5rem,11.5vw,3.6rem)] md:text-[clamp(1.9rem,6.6vw,7.4rem)] font-bold uppercase leading-[0.86]">
            Uma nova companhia. Diferentes mercados. Uma só identidade.
          </h1>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div className="lg:col-span-5" initial={{ opacity: 0, y: 24 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 1.15 }}>
            <p className="text-[1.08rem] leading-relaxed text-white/75 md:text-lg">
              Conectamos marcas, pessoas e histórias por meio da criatividade, da comunicação e da produção de conteúdo. Atuamos em diferentes universos, transformando ideias em experiências e projetos em oportunidades.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => scrollToTarget("#ecossistema")} icon="↓">
                O que podemos fazer por você?
              </Button>
              <Button href="/contato" variant="outline">
                Fale conosco
              </Button>
            </div>
          </motion.div>

          {/* as três empresas, já na primeira dobra */}
          <motion.ul
            className="swipe-row gap-3 sm:grid sm:grid-cols-3 sm:gap-px sm:overflow-hidden sm:rounded-2xl sm:border sm:border-white/10 sm:bg-white/10 lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.3 }}
            aria-label="Empresas do grupo"
          >
            {SUB_BRANDS.map((b) => (
              <li key={b} className="swipe-item !basis-[72%] overflow-hidden rounded-2xl border border-white/10 sm:!basis-auto sm:rounded-none sm:border-0">
                <TLink
                  href={BRANDS[b].href}
                  onMouseEnter={() => setFocus(b)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(b)}
                  onBlur={() => setFocus(null)}
                  className="group flex h-full flex-col gap-4 bg-[#04060D]/80 p-5 backdrop-blur-md transition-colors duration-500 hover:bg-[#04060D]/40"
                >
                  <Logo brand={b} variant="h" className="h-6 self-start" color={ACCENT_ON_DARK[b]} />
                  <span className="text-sm leading-snug text-white/70">{PITCH[b]}</span>
                  <span className="mt-auto flex items-center justify-between font-display text-[10px] uppercase tracking-[0.22em] text-white/50 transition group-hover:text-white">
                    Entrar <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </span>
                </TLink>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.button
          onClick={() => scrollToTarget("#ecossistema")}
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 1.8 }}
          className="mt-10 hidden items-center gap-4 self-start font-display text-[10px] uppercase tracking-[0.3em] text-white/50 transition hover:text-white md:flex"
          aria-label="Rolar para o ecossistema R2"
        >
          <span className="relative h-12 w-px overflow-hidden bg-white/15">
            <span className="scroll-line absolute inset-0 bg-[#185CFF]" />
          </span>
          Role para explorar
        </motion.button>
      </motion.div>
    </section>
  );
}

/** Celular: as 6 fotos oficiais em sequência, com barras de progresso no estilo stories. */
const ALL = SUB_BRANDS.flatMap((b) => REELS[b].map((m) => ({ ...m, b })));
function MobileReel({ tick, loaded, reduce }: { tick: number; loaded: boolean; reduce: boolean }) {
  const cur = tick % ALL.length;
  return (
    <motion.div
      className="absolute inset-x-0 top-0 h-[70svh] md:hidden"
      initial={{ opacity: 0, scale: 1.08 }}
      animate={loaded ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {ALL.map((m, i) => (
        <div key={m.src} className="absolute inset-0 transition-opacity duration-[1200ms]" style={{ opacity: i === cur ? 1 : 0 }}>
          <div className="absolute inset-0" style={{ animation: !reduce && i === cur ? "kenburns 6s linear forwards" : undefined }}>
            <Img src={m.src} alt={m.alt} fill priority={i < 2} sizes="100vw" quality={72} className="object-[50%_30%]" />
          </div>
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04060D]/70 via-[#04060D]/10 to-[#04060D]" />
      <div className="absolute inset-x-5 top-[84px] flex gap-1.5">
        {ALL.map((m, i) => (
          <span key={m.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
            <span
              key={i === cur ? `on-${tick}` : "off"}
              className="block h-full origin-left bg-white"
              style={{ transform: i < cur ? "scaleX(1)" : "scaleX(0)", animation: i === cur && !reduce ? "story 4.2s linear forwards" : undefined }}
            />
          </span>
        ))}
      </div>
      <span
        key={cur}
        className="absolute right-5 top-[100px] rounded-full px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#04060D] [animation:fadein_.6s_ease]"
        style={{ background: ACCENT_ON_DARK[ALL[cur].b] }}
      >
        {BRANDS[ALL[cur].b].name}
      </span>
    </motion.div>
  );
}
