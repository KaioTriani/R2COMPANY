"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MEDIA } from "@/content/media";
import { ACCENT_ON_DARK, BRANDS } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Reveal } from "@/components/motion/Reveal";
import { TLink } from "@/components/motion/Transition";
import { Img, useLoaded } from "@/components/ui/primitives";

const FRONTS = [
  { b: "creative" as const, handle: "@r2.creativee", lead: "Posicionando você e sua marca no digital.", d: "Estratégia de conteúdo, fotografia, vídeo, design e gestão de redes sociais para empresas e instituições que querem crescer com consistência." },
  { b: "sports" as const, handle: "@r2.sportss", lead: "Estratégia e imagem para quem move o esporte.", d: "Comunicação esportiva, cobertura de jogos, bastidores e fortalecimento da marca de clubes, projetos e atletas." },
  { b: "weeding" as const, handle: "@r2.weddingg", lead: "Histórias contadas por imagens.", d: "Registros de casamento com sensibilidade, direção leve e um olhar cinematográfico que atravessa o tempo." },
];

const STATS = [
  { n: "6", u: "anos", d: "contando histórias" },
  { n: "3", u: "frentes", d: "especializadas" },
  { n: "PB", u: "João Pessoa", d: "para todo o Nordeste" },
];

const CHAPTERS = [
  {
    k: "O começo",
    t: "Há 6 anos, a gente começou com uma ideia simples: toda marca, projeto ou momento importante tem uma história que merece ser bem contada.",
    d: "O nosso trabalho é garantir que ela chegue às pessoas certas, do jeito certo.",
    img: MEDIA.r2.creative2,
  },
  {
    k: "O jeito R2",
    t: "A gente não acredita em fórmula pronta nem em post só para cumprir tabela.",
    d: "Sediada em João Pessoa (PB), a R2 Company entrega soluções em comunicação, estratégia e imagem. Primeiro entendemos quem você é, o seu público e o seu objetivo. Só depois ligamos a câmera, abrimos o design e colocamos a estratégia para rodar.",
    img: MEDIA.r2.sports2,
  },
  {
    k: "Três frentes",
    t: "Como atendemos universos muito diferentes, organizamos nossa atuação em três frentes especializadas.",
    d: "Cada uma com equipe, linguagem e identidade próprias, todas com o mesmo cuidado R2.",
    img: MEDIA.r2.wedding2,
  },
];

const FRONT_IMG = { creative: MEDIA.r2.creative, sports: MEDIA.r2.sports, weeding: MEDIA.r2.wedding };

export function CompanyHistory() {
  const loaded = useLoaded();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  return (
    <>
      {/* abertura com a equipe */}
      <section ref={ref} id="sobre" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden text-white" aria-labelledby="co-hist">
        <motion.div style={{ y: reduce ? 0 : imgY }} className="absolute inset-0">
          <Img src="/media/r2/equipe-creative.webp" alt="Equipe da R2 Company" fill priority sizes="100vw" className="object-[50%_35%]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/30" />
        <div className="container-r2 relative pb-28 pt-40 md:pb-20">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }} className="eyebrow mb-6 text-accent">
            Sobre nós
          </motion.p>
          {loaded ? (
            <h1 id="co-hist" className="max-w-5xl font-display text-[clamp(2.6rem,6.4vw,6.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
              <MaskText text="Toda história merece" animateOnMount delay={0.3} className="block" />
              <MaskText text="ser bem contada." animateOnMount delay={0.45} className="block text-accent" />
            </h1>
          ) : (
            <h1 className="invisible text-[clamp(2.6rem,6.4vw,6.4rem)]">Toda história merece ser bem contada.</h1>
          )}
          <ul className="mt-10 grid grid-cols-3 gap-2 md:mt-14 md:max-w-3xl md:gap-4">
            {STATS.map((st, k) => (
              <motion.li
                key={st.u}
                initial={{ opacity: 0, y: 24 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.8 + k * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/15 bg-black/30 p-3 backdrop-blur-md md:p-5"
              >
                <p className="font-display text-[clamp(1.8rem,7vw,3.4rem)] font-bold leading-none text-white">{st.n}</p>
                <p className="mt-2 font-display text-[10px] uppercase tracking-[0.18em] text-accent md:text-xs">{st.u}</p>
                <p className="mt-1 text-[11px] leading-snug text-white/60 md:text-sm">{st.d}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* a história em capítulos */}
      <section className="relative py-20 md:py-32" aria-label="Nossa história">
        <div className="container-r2">
          <ol className="relative space-y-16 md:space-y-28">
            <span aria-hidden className="absolute bottom-0 left-[11px] top-2 w-px bg-line md:left-1/2" />
            {CHAPTERS.map((c, k) => (
              <li key={c.k} className="relative grid gap-6 pl-10 md:grid-cols-2 md:items-center md:gap-20 md:pl-0">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-20% 0px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent font-display text-[10px] text-on-accent md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  {k + 1}
                </motion.span>
                <Reveal className={k % 2 ? "md:order-2" : ""}>
                  <p className="eyebrow mb-4 text-accent">
                    0{k + 1} · {c.k}
                  </p>
                  <p className="font-display text-[clamp(1.35rem,2.4vw,2.1rem)] font-semibold uppercase leading-[1.05]">{c.t}</p>
                  <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{c.d}</p>
                </Reveal>
                <Reveal delay={0.1} className={k % 2 ? "md:order-1" : ""}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[5/4]">
                    <Img src={c.img.src} alt={c.img.alt} fill sizes="(max-width: 768px) 90vw, 45vw" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* as três frentes */}
      <section className="pb-20 md:pb-32" aria-labelledby="co-frentes">
        <div className="container-r2">
          <div className="mb-8 flex items-end justify-between gap-4 md:mb-12">
            <h2 id="co-frentes" className="font-display text-[clamp(1.9rem,4.4vw,4rem)] font-bold uppercase leading-[0.92]">
              <MaskText text="Nossas frentes" />
            </h2>
            <p aria-hidden className="font-display text-[10px] uppercase tracking-[0.25em] text-muted md:hidden">Arraste →</p>
          </div>
          <ul className="swipe-row gap-4 md:grid md:grid-cols-3 md:gap-5">
            {FRONTS.map((f, k) => (
              <Reveal key={f.b} delay={k * 0.08} className="swipe-item h-full">
                <li className="h-full">
                  <TLink href={BRANDS[f.b].href} className="group relative flex h-full min-h-[480px] flex-col overflow-hidden rounded-3xl border border-line p-6 text-white active:scale-[0.98] md:p-8">
                    <Img src={FRONT_IMG[f.b].src} alt={FRONT_IMG[f.b].alt} fill sizes="(max-width: 768px) 85vw, 33vw" className="transition-transform duration-[1.6s] group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
                    <span className="relative font-display text-xs uppercase tracking-[0.2em]" style={{ color: ACCENT_ON_DARK[f.b] }}>
                      {f.handle}
                    </span>
                    <span className="relative mt-auto">
                      <Logo brand={f.b} variant="h" className="h-8 md:h-9" color={ACCENT_ON_DARK[f.b]} />
                      <span className="mt-5 block font-display text-xl font-semibold uppercase leading-tight">{f.lead}</span>
                      <span className="mt-3 block text-sm leading-relaxed text-white/75">{f.d}</span>
                      <span
                        className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em]"
                        style={{ background: ACCENT_ON_DARK[f.b], color: f.b === "creative" ? "#fff" : "#05070C" }}
                      >
                        Conhecer a {BRANDS[f.b].short} →
                      </span>
                    </span>
                  </TLink>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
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
  const big = "font-display text-[clamp(2.6rem,7vw,6.5rem)] font-bold uppercase leading-[0.85] tracking-[-0.03em] text-accent";
  return (
    <section className="pb-20 md:py-36" aria-labelledby="co-pos">
      <div className="container-r2">
        <h2 id="co-pos" className="sr-only">Missão, visão e valores</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6 md:p-12">
              <h3 className={big}>Missão</h3>
              <p className="mt-6 text-lg md:mt-10 md:text-xl leading-relaxed md:text-2xl">
                Transformar estratégia e imagem em presença real, ajudando marcas, projetos esportivos e pessoas a comunicarem quem são com verdade,
                intenção e alto padrão visual.
              </p>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6 md:p-12">
              <h3 className={big}>Visão</h3>
              <p className="mt-6 text-lg md:mt-10 md:text-xl leading-relaxed md:text-2xl">
                Consolidar a R2 Company como referência em comunicação e produção audiovisual na Paraíba e no Nordeste, reconhecida não só pela
                estética do que entrega, mas pelo cuidado com cada identidade e pelo resultado que gera.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-5">
          <div className="rounded-2xl border border-line bg-surface/60 py-6 sm:p-8 md:p-12">
            <h3 className={`${big} px-6 sm:px-0`}>Valores</h3>
            <ul className="swipe-row mt-6 !mx-0 gap-3 !px-6 sm:!px-0 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-xl sm:border sm:border-line sm:bg-line md:mt-10 lg:grid-cols-5">
              {VALUES.map((v, k) => (
                <li key={v.t} className="swipe-item !basis-[72%] flex min-h-[200px] flex-col rounded-xl border border-line bg-bg p-6 sm:!basis-auto sm:rounded-none sm:border-0">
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
