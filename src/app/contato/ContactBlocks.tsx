"use client";

import { ACCENT_ON_DARK, BRANDS, SITE, SUB_BRANDS, whatsappLink } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { MaskText, Reveal } from "@/components/motion/Reveal";
import { useLoaded } from "@/components/ui/primitives";

export function ContactHeading() {
  const loaded = useLoaded();
  return (
    <header className="grid gap-10 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p className="eyebrow mb-8 text-accent">Contato</p>
        {loaded ? (
          <h1 className="font-display text-[clamp(2.6rem,8vw,8rem)] font-bold uppercase leading-[0.86] tracking-[-0.035em]">
            <MaskText text="Vamos" animateOnMount delay={0.15} className="block" />
            <MaskText text="conversar." animateOnMount delay={0.3} className="block text-accent" />
          </h1>
        ) : (
          <h1 className="invisible text-[clamp(2.6rem,8vw,8rem)]">Vamos conversar.</h1>
        )}
      </div>
      <p className="text-lg text-muted md:col-span-4">
        Escolha a operação, conte o projeto e a gente direciona para a equipe certa. Para respostas rápidas, use o WhatsApp.
      </p>
    </header>
  );
}

export function ContactChannels() {
  const channels = [
    { k: "WhatsApp", v: "(83) 99181-6116", href: whatsappLink(), ext: true },
    { k: "Instagram", v: SITE.instagramHandle, href: SITE.instagram, ext: true },
    { k: "E-mail", v: SITE.email, href: `mailto:${SITE.email}`, ext: false },
  ];
  return (
    <div className="space-y-10">
      <ul className="divide-y divide-[var(--line)] border-y border-line">
        {channels.map((c) => (
          <li key={c.k}>
            <a
              href={c.href}
              {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-accent"
            >
              <span>
                <span className="eyebrow block text-muted">{c.k}</span>
                <span className="mt-2 block font-display text-xl md:text-2xl">{c.v}</span>
              </span>
              <span aria-hidden className="text-2xl transition-transform duration-500 group-hover:-rotate-45">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div>
        <p className="eyebrow mb-5 text-muted">Fale direto com cada operação</p>
        <ul className="space-y-3">
          {SUB_BRANDS.map((s, k) => (
            <Reveal key={s} delay={k * 0.08}>
              <li>
                <a
                  href={whatsappLink(`Olá, ${BRANDS[s].name}! Vim pelo site e quero falar sobre um projeto.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-[var(--accent)]"
                >
                  <span>
                    <Logo brand={s} variant="h" className="h-6" color={ACCENT_ON_DARK[s]} />
                    <span className="mt-2 block text-sm text-muted">{BRANDS[s].descriptor}</span>
                  </span>
                  <span className="font-display text-[10px] uppercase tracking-[0.2em] text-muted transition group-hover:text-fg">WhatsApp →</span>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>

      <p className="text-sm text-muted">
        {SITE.address ?? `${SITE.region}. Endereço comercial a confirmar.`}
        <br />
        Atendimento de segunda a sexta, em horário comercial (a confirmar).
      </p>
    </div>
  );
}
