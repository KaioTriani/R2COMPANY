"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SPORTS_FILMS, SPORTS_SERVICES, type Film } from "@/content/brands";
import { PARTNERS_SPORTS } from "@/content/partners";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Reveal } from "@/components/motion/Reveal";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { Button, DemoNote, Img, useLoaded } from "@/components/ui/primitives";
import { FilmPlayer } from "@/components/ui/overlays";
import { PartnerMarquee } from "@/components/ui/Partners";
import { PortfolioGrid, TypeMarquee } from "@/components/sections/shared";

/** Fundo da abertura: só as fotos oficiais da R2 Sports. */
const CUTS = [
  { src: "/media/sports-r2/sports-04.webp", alt: "Jogadora de rosa sorrindo e apontando para o céu" },
  { src: "/media/sports-r2/sports-01.webp", alt: "Atleta de vermelho conduzindo a bola no gramado à noite" },
  { src: "/media/sports-r2/sports-09.webp", alt: "Atacante saltando para cortar a bola no vôlei" },
  { src: "/media/sports-r2/sports-03.webp", alt: "Goleira de azul batendo tiro de meta" },
  { src: "/media/sports-r2/sports-12.webp", alt: "Atleta dando uma bicicleta no futevôlei na areia" },
  { src: "/media/sports-r2/sports-08.webp", alt: "Jogadora sacando no vôlei com a torcida ao fundo" },
  { src: "/media/sports-r2/sports-11.webp", alt: "Jogador de branco conduzindo a bola em campo de várzea" },
  { src: "/media/sports-r2/sports-02.webp", alt: "Chuteiras rosa pisando na bola no gramado" },
  { src: "/media/sports-r2/sports-10.webp", alt: "Jogadora atacando na rede durante partida de vôlei" },
  { src: "/media/sports-r2/sports-05.webp", alt: "Jogadora de camisa azul-clara chutando a bola no campo" },
  { src: "/media/sports-r2/sports-13.webp", alt: "Atleta segurando a bola na quadra de areia" },
  { src: "/media/sports-r2/sports-07.webp", alt: "Jogador de vôlei tocando a bola na rede da quadra" },
  { src: "/media/sports-r2/sports-06.webp", alt: "Detalhe do tênis e da meia de um atleta em quadra" },
];

/* ------------------------------------------------------------------ */
/* HERO: cortes rápidos, flashes e tipografia em velocidade             */
/* ------------------------------------------------------------------ */
export function SportsHero() {
  const loaded = useLoaded();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [flash, setFlash] = useState(false);
  const [film, setFilm] = useState<Film | null>(null);

  useEffect(() => {
    if (reduce || !loaded) return;
    const id = setInterval(() => {
      setI((v) => (v + 1) % CUTS.length);
      setFlash(true);
      setTimeout(() => setFlash(false), 90);
    }, 1400);
    return () => clearInterval(id);
  }, [reduce, loaded]);

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#05070C] text-white" aria-labelledby="s-hero">
      {/* cortes rápidos */}
      <div className="absolute inset-0">
        {CUTS.map((m, k) => (
          <div key={m.src} className="absolute inset-0" style={{ opacity: k === i ? 1 : 0 }}>
            <div className="absolute inset-0" style={{ animation: k === i && !reduce ? "kenburns 1.6s linear forwards" : undefined }}>
              <Img src={m.src} alt={m.alt} fill priority={k < 2} sizes="100vw" quality={70} />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[#05070C]/55" />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,#05070C_10%,transparent_60%)]" />
      <div aria-hidden className="absolute inset-0 bg-white transition-opacity duration-75" style={{ opacity: flash ? 0.12 : 0 }} />
      {/* faixas diagonais */}
      <motion.div
        initial={{ x: "120%" }}
        animate={loaded ? { x: "0%" } : {}}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        className="absolute right-0 top-[16%] z-10 hidden w-[42%] bg-[#FF6200] py-4 pl-12 pr-[max(2rem,calc((100vw-1280px)/2))] shadow-[0_30px_60px_-25px_rgba(255,98,0,.7)] sm:block md:py-5"
      >
        <div className="flex items-center justify-end gap-5 text-white">
          <span className="font-display text-[10px] font-semibold uppercase leading-tight tracking-[0.28em] md:text-xs">
            Parceiro
            <br />
            oficial
          </span>
          <span aria-hidden className="h-10 w-px bg-white/50" />
          <img src="/partners/banlek.png" alt="Banlek" className="h-9 w-auto md:h-12" />
        </div>
      </motion.div>
      <motion.div aria-hidden initial={{ x: "120%" }} animate={loaded ? { x: "0%" } : {}} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.32 }} className="absolute right-0 top-[calc(16%+92px)] hidden h-3 w-[28%] bg-white sm:block md:top-[calc(16%+108px)] md:h-4" />

      {/* parceiro oficial no celular */}
      <motion.div
        initial={{ x: "110%" }}
        animate={loaded ? { x: "0%" } : {}}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
        className="absolute right-0 top-[92px] z-10 flex w-[86%] items-center justify-end gap-3 rounded-l-full bg-[#FF6200] py-2.5 pl-6 pr-5 shadow-[0_20px_40px_-20px_rgba(255,98,0,.8)] sm:hidden"
      >
        <span className="font-display text-[9px] font-semibold uppercase leading-tight tracking-[0.24em] text-white">
          Parceiro
          <br />
          oficial
        </span>
        <span aria-hidden className="h-7 w-px bg-white/50" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/partners/banlek.png" alt="Banlek" className="h-8 w-auto" />
      </motion.div>
      <div className="container-r2 relative z-10 mt-auto pb-14 pt-32 md:pb-20">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={loaded ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }} className="mb-8 flex items-center gap-4">
          <Logo brand="sports" variant="h" className="h-8 md:h-10" color="#FF6200" />
          <span className="font-display text-[10px] uppercase tracking-[0.3em] text-white/60">
            Cut {String(i + 1).padStart(2, "0")}/{String(CUTS.length).padStart(2, "0")}
          </span>
        </motion.div>
        {loaded ? (
          <h1 id="s-hero" className="max-w-6xl font-display text-[clamp(2.4rem,7.2vw,7.6rem)] font-black uppercase italic leading-[0.86] tracking-[-0.03em]">
            <MaskText text="O esporte é o palco." animateOnMount delay={0.45} stagger={0.05} className="block" />
            <MaskText text="As marcas são as" animateOnMount delay={0.6} stagger={0.05} className="block text-[#FF6200]" />
            <MaskText text="protagonistas." animateOnMount delay={0.75} stagger={0.05} className="block text-[#FF6200]" />
          </h1>
        ) : (
          <h1 className="invisible text-[clamp(2.4rem,7.2vw,7.6rem)]">O esporte é o palco. As marcas são as protagonistas.</h1>
        )}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 1.1 }} className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-white/80">Marketing esportivo, produção e experiências que conectam marcas ao universo do esporte.</p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => scrollToTarget("#portfolio")}>Explore nosso portfólio</Button>
            <Button variant="outline" icon="▶" onClick={() => setFilm(SPORTS_FILMS[0])}>
              Ver vídeo
            </Button>
          </div>
        </motion.div>
      </div>
      <FilmPlayer film={film} onClose={() => setFilm(null)} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function SportsAbout() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["5%", "-25%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-25%", "5%"]);
  return (
    <section ref={ref} id="sobre" className="relative overflow-hidden py-28 md:py-40" aria-labelledby="s-sobre">
      <motion.p aria-hidden style={{ x: x1 }} className="whitespace-nowrap font-display text-[clamp(4rem,14vw,13rem)] font-black uppercase italic leading-none text-outline opacity-25">
        Performance · Energia · Movimento
      </motion.p>
      <div className="container-r2 relative my-14 grid gap-12 md:my-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-6 text-accent">Sobre a R2 Sports</p>
          <h2 id="s-sobre" className="font-display text-[clamp(2rem,4.4vw,4rem)] font-black uppercase italic leading-[0.92]">
            <MaskText text="Uma operação feita para o ritmo do jogo." />
          </h2>
        </div>
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted md:col-span-6 md:col-start-7" delay={0.15}>
          <p>
            A R2 Sports é a operação de marketing esportivo da R2 Company. Atuamos onde o esporte acontece: no gramado, na quadra, na pista e nas redes,
            conectando marcas, atletas e organizações a quem vive cada partida.
          </p>
          <p>Estratégia, produção e ativação no mesmo time. Do planejamento da temporada ao conteúdo publicado minutos depois do apito final.</p>
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-line pt-px">
            {[
              ["Marcas", "Visibilidade com propósito"],
              ["Atletas", "Imagem e narrativa"],
              ["Eventos", "Experiência e cobertura"],
            ].map(([k, v]) => (
              <div key={k} className="bg-bg p-4">
                <p className="font-display text-sm font-bold uppercase text-accent">{k}</p>
                <p className="mt-1 text-xs text-muted">{v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <motion.p aria-hidden style={{ x: x2 }} className="whitespace-nowrap font-display text-[clamp(4rem,14vw,13rem)] font-black uppercase italic leading-none text-white/15">
        Marcas no jogo · Marcas no jogo
      </motion.p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function SportsServices() {
  return (
    <section id="servicos" className="bg-surface py-28 md:py-36" aria-labelledby="s-serv">
      <div className="container-r2">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-6 text-accent">Serviços</p>
            <h2 id="s-serv" className="font-display text-[clamp(2.2rem,5vw,4.6rem)] font-black uppercase italic leading-[0.9]">Escalação</h2>
          </div>
          <DemoNote>Categorias demonstrativas, sujeitas à confirmação</DemoNote>
        </div>
        <p aria-hidden className="mb-4 font-display text-[10px] uppercase tracking-[0.25em] text-muted sm:hidden">Arraste para o lado →</p>
        <ul className="swipe-row gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {SPORTS_SERVICES.map((s, k) => (
            <Reveal key={s.title} delay={(k % 4) * 0.07} className={`swipe-item ${k === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}>
              <li className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-bg p-6 ${k === 0 ? "min-h-[340px] lg:min-h-full" : "min-h-[340px] sm:min-h-[240px]"}`}>
                <div className="absolute inset-0 opacity-100 transition-opacity duration-700 group-hover:opacity-100 lg:opacity-0">
                  <Img src={s.image.src} alt="" fill sizes="(max-width: 1024px) 50vw, 25vw" className="scale-110 transition-transform duration-[2s] group-hover:scale-100" />
                  <div className="absolute inset-0 bg-[#05070C]/70" />
                </div>
                <span className="relative font-display text-[clamp(3rem,5vw,4.5rem)] font-black italic leading-none text-accent/90 transition-colors group-hover:text-white">
                  {String(k + 1).padStart(2, "0")}
                </span>
                <div className="relative mt-auto">
                  <h3 className={`font-display font-bold uppercase leading-tight ${k === 0 ? "text-3xl" : "text-xl"}`}>{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 lg:text-muted lg:group-hover:text-white/80">{s.text}</p>
                </div>
                <span aria-hidden className="absolute right-0 top-0 h-10 w-10 bg-accent [clip-path:polygon(100%_0,0_0,100%_100%)] transition-colors group-hover:bg-white" />
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function SportsPortfolio() {
  return (
    <section id="portfolio" className="py-28 md:py-36" aria-labelledby="s-port">
      <div className="container-r2">
        <div className="mb-12">
          <p className="eyebrow mb-6 text-accent">Portfólio</p>
          <h2 id="s-port" className="font-display text-[clamp(2.2rem,5.4vw,5rem)] font-black uppercase italic leading-[0.9]">
            <MaskText text="Lances que viraram história." />
          </h2>
        </div>
        <PortfolioGrid brand="sports" layout="sports" categories={["Vídeos", "Futebol", "Vôlei", "Futevôlei"]} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PARCEIROS: faixa com os escudos dos times                         */
/* ------------------------------------------------------------------ */
export function SportsPartners() {
  return (
    <section className="relative overflow-hidden border-y border-line py-28 md:py-36" aria-labelledby="s-parc">
      <div className="container-r2">
        <div className="mb-12 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6 text-accent">Marcas parceiras</p>
            <h2 id="s-parc" className="font-display text-[clamp(2.2rem,5.4vw,5rem)] font-black uppercase italic leading-[0.9]">
              <MaskText text="Juntos, movemos o esporte." />
            </h2>
          </div>
          <p className="text-muted md:col-span-5">
            A R2 Sports fica no centro da jogada: conecta marcas, clubes, atletas e eventos para que cada patrocínio vire presença real no jogo.
          </p>
        </div>
        <PartnerMarquee partners={PARTNERS_SPORTS} speed={70} label="Times e parceiros da R2 Sports" />

      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function SportsTicker() {
  return (
    <div className="-rotate-2 bg-[#FF6200] py-4 text-[#05070C] text-[clamp(1.6rem,4vw,3rem)] [--accent:#ffffff]">
      <TypeMarquee words={["Matchday", "Ativação", "Atletas", "Patrocínio", "Conteúdo ao vivo", "Bastidores"]} speed={25} />
    </div>
  );
}
