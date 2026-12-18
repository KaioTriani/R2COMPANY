"use client";

import { ACCENT_ON_DARK, BRANDS } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Reveal } from "@/components/motion/Reveal";
import { TLink } from "@/components/motion/Transition";
import { useLoaded } from "@/components/ui/primitives";

const FRONTS = [
  { b: "creative" as const, handle: "@r2.creativee", lead: "Posicionando você e sua marca no digital.", d: "Estratégia de conteúdo, fotografia, vídeo, design e gestão de redes sociais para empresas e instituições que querem crescer com consistência." },
  { b: "sports" as const, handle: "@r2.sportss", lead: "Estratégia e imagem para quem move o esporte.", d: "Comunicação esportiva, cobertura de jogos, bastidores e fortalecimento da marca de clubes, projetos e atletas." },
  { b: "weeding" as const, handle: "@r2.weddingg", lead: "Histórias contadas por imagens.", d: "Registros de casamento com sensibilidade, direção leve e um olhar cinematográfico que atravessa o tempo." },
];

export function CompanyHistory() {
  const loaded = useLoaded();
  return (
    <section id="sobre" className="pb-20 pt-36 md:pb-28 md:pt-44" aria-labelledby="co-hist">
      <div className="container-r2">
        <p className="eyebrow mb-8 text-accent">Sobre nós</p>
        {loaded ? (
          <h1 id="co-hist" className="max-w-5xl font-display text-[clamp(2.4rem,6.4vw,6.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
            <MaskText text="Toda história merece" animateOnMount delay={0.2} className="block" />
            <MaskText text="ser bem contada." animateOnMount delay={0.35} className="block text-accent" />
          </h1>
        ) : (
          <h1 className="invisible text-[clamp(2.4rem,6.4vw,6.4rem)]">Toda história merece ser bem contada.</h1>
        )}
        <div className="mt-14 grid gap-10 border-t border-line pt-12 md:mt-20 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug">
              Há 6 anos, a gente começou com uma ideia simples: toda marca, projeto ou momento importante tem uma história que merece ser bem contada. O
              nosso trabalho é garantir que ela chegue às pessoas certas, do jeito certo.
            </p>
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted md:col-span-6 md:col-start-7" delay={0.1}>
            <p>
              Sediada em João Pessoa (PB), a R2 Company entrega soluções em comunicação, estratégia e imagem. A gente não acredita em fórmula pronta nem
              em post só para cumprir tabela. Primeiro entendemos quem você é, o seu público e o seu objetivo. Só depois ligamos a câmera, abrimos o
              design e colocamos a estratégia para rodar.
            </p>
            <p>Como atendemos universos muito diferentes, organizamos nossa atuação em três frentes especializadas.</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {FRONTS.map((f, k) => (
            <Reveal key={f.b} delay={k * 0.08} className="h-full">
              <li className="flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-7 md:p-8">
                <Logo brand={f.b} variant="h" className="h-8 self-start md:h-9" color={ACCENT_ON_DARK[f.b]} />
                <p className="mt-8 font-display text-xl font-semibold uppercase leading-tight">{f.lead}</p>
                <p className="mt-4 leading-relaxed text-muted">{f.d}</p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <span className="font-display text-xs uppercase tracking-[0.2em]" style={{ color: ACCENT_ON_DARK[f.b] }}>
                    {f.handle}
                  </span>
                  <TLink href={BRANDS[f.b].href} className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-fg/80 transition-colors hover:text-fg">
                    Entrar →
                  </TLink>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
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
