"use client";

import { MaskText } from "@/components/motion/Reveal";
import { useLoaded } from "@/components/ui/primitives";

export function EventsHeading() {
  const loaded = useLoaded();
  return (
    <header>
      <p className="eyebrow mb-8 text-accent">Eventos e produções</p>
      {loaded ? (
        <h1 className="font-display text-[clamp(2.6rem,8vw,8.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.035em]">
          <MaskText text="Ideias em movimento." animateOnMount delay={0.15} className="block" />
          <MaskText text="Experiências em cena." animateOnMount delay={0.3} className="block text-accent" />
        </h1>
      ) : (
        <h1 className="invisible text-[clamp(2.6rem,8vw,8.4rem)]">Ideias em movimento. Experiências em cena.</h1>
      )}
      <p className="mt-8 max-w-2xl text-lg text-muted">Um panorama do que as três operações do grupo estão produzindo. Filtre por empresa e abra cada registro.</p>
    </header>
  );
}
