"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MEDIA } from "@/content/media";
import { WEEDING_FILMS, WEEDING_GALLERY, WEEDING_SERVICES, type Film } from "@/content/brands";
import { whatsappLink } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Parallax, Reveal } from "@/components/motion/Reveal";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { Button, FilterTabs, Img, useLoaded } from "@/components/ui/primitives";
import { FilmPlayer, Lightbox } from "@/components/ui/overlays";
import { ContactForm } from "@/components/ui/ContactForm";
import { PortfolioGrid } from "@/components/sections/shared";

const HERO = [MEDIA.wedding.ceremonyOutdoor, MEDIA.wedding.vineyard, MEDIA.wedding.gazebo, MEDIA.wedding.graySuit];

/* ------------------------------------------------------------------ */
export function WeedingHero() {
  const loaded = useLoaded();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const o = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % HERO.length), 6500);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[640px] items-end overflow-hidden text-[#FBF7F1]" aria-labelledby="w-hero">
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-0">
        {HERO.map((m, k) => (
          <div key={m.src} className="absolute inset-0 transition-opacity duration-[2400ms] ease-in-out" style={{ opacity: k === i ? 1 : 0 }}>
            <div className="absolute inset-0" style={{ animation: !reduce && k === i ? "kenburns 12s ease-out forwards" : undefined }}>
              <Img src={m.src} alt={m.alt} fill priority={k === 0} sizes="100vw" quality={78} />
            </div>
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-0 bg-[#061A4A]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061A4A] via-[#061A4A]/30 to-[#061A4A]/40" />
      {/* moldura fina dourada */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.02 }}
        animate={loaded ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2, delay: 0.4 }}
        className="pointer-events-none absolute inset-4 border border-[#C99A5B]/35 md:inset-8"
      />

      <div aria-hidden className="absolute inset-x-8 top-[96px] z-10 flex gap-1.5 md:hidden">
        {HERO.map((m, k) => (
          <span key={m.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
            <span
              key={k === i ? `on-${i}` : "off"}
              className="block h-full origin-left bg-[#C99A5B]"
              style={{ transform: k < i ? "scaleX(1)" : "scaleX(0)", animation: k === i && !reduce ? "story 6.5s linear forwards" : undefined }}
            />
          </span>
        ))}
      </div>
      <motion.div style={{ opacity: reduce ? 1 : o }} className="container-r2 relative z-10 pb-28 md:pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.4, delay: 0.3 }}>
          <Logo brand="weeding" variant="h" className="mb-6 h-7 md:mb-10 md:h-10" color="#C99A5B" />
        </motion.div>
        {loaded ? (
          <h1 id="w-hero" className="max-w-5xl">
            <MaskText text="Histórias reais." animateOnMount delay={0.5} stagger={0.09} className="block font-display text-[clamp(2.6rem,7.6vw,7.8rem)] font-medium uppercase leading-[0.9] tracking-[-0.02em]" />
            <MaskText text="Emoções eternas." animateOnMount delay={0.75} stagger={0.09} className="block font-serif text-[clamp(3rem,8.6vw,8.8rem)] italic leading-[0.95] text-[#C99A5B]" />
          </h1>
        ) : (
          <h1 className="invisible text-[clamp(2.6rem,7.6vw,7.8rem)]">Histórias reais. Emoções eternas.</h1>
        )}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.4, delay: 1.2 }} className="mt-6 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-8">
          <p className="max-w-lg text-base md:text-lg leading-relaxed text-[#FBF7F1]/80">
            Fotografia e storymaker para casamentos, transformando momentos únicos em lembranças que atravessam o tempo.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Button onClick={() => scrollToTarget("#portfolio")} icon="↓">
              Conheça nosso trabalho
            </Button>
            <div className="hidden gap-2 md:flex" aria-hidden>
              {HERO.map((_, k) => (
                <span key={k} className={`h-px transition-all duration-700 ${k === i ? "w-10 bg-[#C99A5B]" : "w-4 bg-white/30"}`} />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function WeedingAbout() {
  return (
    <section id="sobre" className="relative py-20 md:py-40" aria-labelledby="w-sobre">
      <div className="container-r2 grid gap-14 md:grid-cols-12 md:items-center md:gap-16">
        <div className="relative mx-auto w-[82%] md:col-span-5 md:w-auto">
          <Parallax speed={0.12} className="aspect-[3/4] rounded-t-full">
            <Img src={MEDIA.wedding.bride.src} alt={MEDIA.wedding.bride.alt} fill sizes="(max-width: 768px) 100vw, 40vw" />
          </Parallax>
          <div className="absolute -bottom-6 -right-1 w-28 overflow-hidden rounded-full border-4 border-bg md:-bottom-8 md:-right-4 md:w-40 lg:w-52">
            <div className="relative aspect-square">
              <Img src={MEDIA.wedding.hands.src} alt={MEDIA.wedding.hands.alt} fill sizes="200px" />
            </div>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="eyebrow mb-8 text-accent">Sobre a R2 Wedding</p>
          <h2 id="w-sobre" className="font-serif text-[clamp(2.2rem,4.8vw,4.4rem)] leading-[1.02]">
            <MaskText text="Não fotografamos casamentos." className="block" />
            <MaskText text="Contamos histórias de amor." className="block italic text-accent" delay={0.15} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-10 text-lg leading-relaxed text-muted">
              A R2 Wedding é a operação de fotografia e storymaker para casamentos da R2 Company. Trabalhamos com discrição durante o dia e com cuidado
              artesanal depois dele: cada imagem é escolhida e tratada para que vocês revivam o que sentiram, não apenas o que viram.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Enquanto a fotografia eterniza, o storymaker compartilha em tempo real os bastidores com quem está longe. Dois olhares para o mesmo dia.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-2 border-t border-line pt-8 md:mt-12 md:grid md:grid-cols-3 md:gap-6">
            {["Olhar editorial", "Presença discreta", "Entrega cuidadosa"].map((t) => (
              <p key={t} className="rounded-full border border-accent/40 px-4 py-2 font-display text-[10px] uppercase leading-relaxed tracking-[0.2em] text-fg/80 md:rounded-none md:border-0 md:p-0 md:text-xs">
                {t}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function WeedingServices() {
  const [active, setActive] = useState(0);
  const s = WEEDING_SERVICES[active];
  return (
    <section id="servicos" className="relative bg-surface py-20 md:py-36" aria-labelledby="w-serv">
      <div className="container-r2">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-6 text-accent">Serviços</p>
            <h2 id="w-serv" className="font-serif text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02]">
              Como cuidamos <em className="text-accent">do seu dia</em>
            </h2>
          </div>
        </div>
        <div className="grid gap-12 md:grid-cols-12">
          <ul className="md:col-span-7">
            {WEEDING_SERVICES.map((sv, k) => (
              <li key={sv.title} className="border-t border-line last:border-b">
                <button
                  onMouseEnter={() => setActive(k)}
                  onFocus={() => setActive(k)}
                  onClick={() => setActive(k)}
                  aria-expanded={active === k}
                  className="group flex w-full items-baseline gap-4 py-5 text-left md:gap-6 md:py-6"
                >
                  <span className="font-display text-xs text-muted">{String(k + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 font-display text-[clamp(1.3rem,2.4vw,2rem)] uppercase tracking-tight transition-colors duration-500 ${active === k ? "text-accent" : "text-fg/80 group-hover:text-fg"}`}>
                    {sv.title}
                  </span>
                  <span aria-hidden className={`text-accent transition-all duration-500 ${active === k ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}>
                    ✦
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {active === k && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-10 text-muted md:pb-6 md:pl-12">{sv.text}</p>
                      <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl md:hidden">
                        <Img src={sv.image.src} alt={sv.image.alt} fill sizes="100vw" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-t-full md:col-span-5 md:block">
            <AnimatePresence mode="popLayout">
              <motion.div key={s.image.src} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
                <Img src={s.image.src} alt={s.image.alt} fill sizes="40vw" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
const CATS = ["Todos", "Cerimônia", "Detalhes", "Pré-wedding"];

export function WeedingGallery() {
  const [cat, setCat] = useState("Todos");
  const [lb, setLb] = useState<number | null>(null);
  const [more, setMore] = useState(10);
  const list = WEEDING_GALLERY.filter((g) => cat === "Todos" || g.category === cat);
  const ratio = { portrait: "aspect-[3/4]", landscape: "aspect-[4/3]", square: "aspect-square" };
  return (
    <section id="portfolio" className="py-20 md:py-36 [--more-display:none] md:[--more-display:block]" aria-labelledby="w-port">
      <div className="container-r2">
        <div className="mb-14 text-center">
          <p className="eyebrow mb-6 text-accent">Portfólio fotográfico</p>
          <h2 id="w-port" className="font-serif text-[clamp(2.4rem,5.4vw,5rem)] leading-none">
            <MaskText text="Momentos que" className="block" />
            <MaskText text="ficam para sempre" className="block italic text-accent" delay={0.12} />
          </h2>
        </div>
        <div className="mb-12 flex justify-center">
          <FilterTabs label="Categorias de fotografia" options={CATS.map((c) => ({ id: c, label: c }))} value={cat} onChange={(c) => { setCat(c); setMore(10); }} />
        </div>
        <motion.div layout className="columns-2 gap-3 sm:gap-5 lg:columns-3 [&>*]:mb-3 sm:[&>*]:mb-5">
          <AnimatePresence mode="popLayout">
            {list.map((g, k) => (
              <motion.button
                layout
                key={g.src}
                style={k >= more ? { display: "var(--more-display, none)" } : undefined}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (k % 6) * 0.04 }}
                onClick={() => setLb(k)}
                data-cursor="image"
                data-cursor-label="Ampliar"
                aria-label={`Ampliar foto: ${g.alt}`}
                className={`group relative block w-full break-inside-avoid overflow-hidden bg-surface ${ratio[g.ratio]}`}
              >
                <Img src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="transition-transform duration-[2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]" />
                <span className="absolute inset-0 bg-[#061A4A]/0 transition-colors duration-700 group-hover:bg-[#061A4A]/30" />
                <span className="absolute bottom-4 left-4 translate-y-2 font-display text-[10px] uppercase tracking-[0.25em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
                  {g.category}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length > more && (
          <div className="mt-8 flex justify-center md:hidden">
            <Button variant="outline" onClick={() => setMore((m) => m + 10)} icon="+">
              Ver mais fotos ({list.length - more})
            </Button>
          </div>
        )}
      </div>
      <Lightbox items={list} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function WeedingStories() {
  return (
    <section className="border-t border-line py-28 md:py-36" aria-labelledby="w-hist">
      <div className="container-r2">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-6 text-accent">Histórias completas</p>
            <h2 id="w-hist" className="font-serif text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02]">
              Casamentos <em className="text-accent">contados do início ao fim</em>
            </h2>
          </div>
        </div>
        <PortfolioGrid brand="weeding" categories={["Casamento no campo", "Casamento na praia", "Cerimônia"]} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function WeedingFilms() {
  const [film, setFilm] = useState<Film | null>(null);
  return (
    <section className="relative overflow-hidden bg-[#04122F] py-28 text-[#FBF7F1] md:py-36" aria-labelledby="w-films">
      <div className="container-r2">
        <div className="mb-14 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6 text-accent">Filmes e vídeos</p>
            <h2 id="w-films" className="font-serif text-[clamp(2.4rem,5vw,4.8rem)] leading-none">
              O dia inteiro, <em className="text-accent">em movimento</em>
            </h2>
          </div>
          <p className="text-muted md:col-span-5">Filmes de casamento com linguagem de cinema: trilha, ritmo e narrativa pensados para cada casal.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {WEEDING_FILMS.map((f, k) => (
            <Reveal key={f.id} delay={k * 0.1} className={k === 0 ? "md:col-span-3" : ""}>
              <button onClick={() => setFilm(f)} data-cursor="play" data-cursor-label="Play" className="group relative block w-full text-left" aria-label={`Assistir ${f.title}`}>
                <div className={`relative overflow-hidden ${k === 0 ? "aspect-[21/9]" : "aspect-video"}`}>
                  <Img src={f.frames[0].src} alt={f.frames[0].alt} fill sizes={k === 0 ? "100vw" : "50vw"} className="transition-transform duration-[2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-[#061A4A]/40 transition group-hover:bg-[#061A4A]/20" />
                  <div className="absolute inset-x-0 top-0 h-[8%] bg-black/70" />
                  <div className="absolute inset-x-0 bottom-0 h-[8%] bg-black/70" />
                  <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C99A5B] bg-[#061A4A]/40 text-[#C99A5B] backdrop-blur transition-transform duration-500 group-hover:scale-110 md:h-24 md:w-24">
                    <svg width="18" height="18" viewBox="0 0 12 12" aria-hidden>
                      <path d="M3 1.5l7.5 4.5L3 10.5z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl italic">{f.title}</p>
                    <p className="text-sm text-muted">{f.subtitle}</p>
                  </div>
                  <span className="font-display text-xs tracking-[0.2em] text-accent">{f.duration}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">Prévias demonstrativas montadas com imagens ilustrativas. Os filmes oficiais entram aqui.</p>
      </div>
      <FilmPlayer film={film} onClose={() => setFilm(null)} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function WeedingContact() {
  return (
    <section id="contato" className="relative overflow-hidden py-20 md:py-40" aria-labelledby="w-cta">
      <div className="absolute inset-0 opacity-25">
        <Img src={MEDIA.wedding.mountains.src} alt="" fill sizes="100vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/85 to-bg" />
      <div className="container-r2 relative grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-8 text-accent">Orçamento</p>
          <h2 id="w-cta" className="font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02]">
            Vamos contar a história <em className="text-accent">do seu grande dia?</em>
          </h2>
          <p className="mt-8 max-w-md text-lg text-muted">Conte a data, o lugar e o que vocês imaginam. A gente responde com uma proposta pensada para o casal.</p>
          <div className="mt-10">
            <Button href={whatsappLink("Olá, R2 Wedding! Quero um orçamento para o nosso casamento.")} external variant="outline">
              Chamar no WhatsApp
            </Button>
          </div>
        </div>
        <div className="rounded-[28px] border border-line bg-surface/70 p-6 backdrop-blur md:col-span-7 md:p-10">
          <ContactForm
            defaultBrand="weeding"
            brandSelect={false}
            title="Solicitar orçamento de casamento"
            fields={[
              { name: "nomes", label: "Nomes do casal", required: true },
              { name: "email", label: "E-mail", type: "email", required: true },
              { name: "data", label: "Data do casamento", type: "date" },
              { name: "local", label: "Cidade / local" },
              { name: "servico", label: "Serviço de interesse", options: ["Fotografia", "Storymaker", "Fotografia + Storymaker", "Filme do casamento", "Pacote completo"] },
              { name: "convidados", label: "Número estimado de convidados", type: "number" },
              { name: "mensagem", label: "Conte um pouco sobre vocês", textarea: true },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
