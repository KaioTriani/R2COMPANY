"use client";

import { MaskText } from "@/components/motion/Reveal";
import { useLoaded } from "@/components/ui/primitives";

export function PortfolioHeading() {
  const loaded = useLoaded();
  return (
    <header>
      <p className="eyebrow mb-8 text-accent">Portfólio do grupo</p>
      {loaded ? (
        <h1 className="font-display text-[clamp(2.6rem,8vw,8.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.035em]">
          <MaskText text="Três operações." animateOnMount delay={0.15} className="block" />
          <MaskText text="Um só portfólio." animateOnMount delay={0.3} className="block text-accent" />
        </h1>
      ) : (
        <h1 className="invisible text-[clamp(2.6rem,8vw,8.4rem)]">Três operações. Um só portfólio.</h1>
      )}
      <p className="mt-8 max-w-2xl text-lg text-muted">Trabalhos da R2 Wedding, da R2 Sports e da R2 Creative. Filtre por empresa e abra cada projeto para ver objetivo, conceito e imagens.</p>
    </header>
  );
}
