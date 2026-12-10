import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home/Hero";
import { AboutNarrative, Ecosystem, FinalCTA } from "@/components/sections/home/Sections";
import { EventsGrid, PortfolioGrid, TypeMarquee } from "@/components/sections/shared";
import { PartnerMarquee } from "@/components/ui/Partners";
import { TestimonialCarousel } from "@/components/ui/Testimonials";
import { Button, SectionHead } from "@/components/ui/primitives";
import { PARTNERS_COMPANY } from "@/content/partners";

export const metadata: Metadata = {
  title: { absolute: "R2 Company · Uma nova companhia. Diferentes mercados. Uma só identidade." },
  description:
    "A R2 Company conecta produção audiovisual, marketing esportivo e posicionamento de marca através de três empresas: R2 Wedding, R2 Sports e R2 Creative.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div data-brand="company" className="bg-bg text-fg">
      <HomeHero />
      <Ecosystem />

      {/* faixa de serviços no degradê azul da R2 Company (#185CFF → #3154BA) */}
      <div className="bg-[linear-gradient(90deg,#3154BA_0%,#185CFF_50%,#3154BA_100%)] py-6 text-[clamp(2rem,5vw,4.2rem)] text-white">
        <TypeMarquee
          words={["Audiovisual", "Casamentos", "Marketing esportivo", "Posicionamento de marca", "Fotografia", "Storymaker", "Assessoria de comunicação", "R2 Company"]}
          speed={70}
          starClassName="text-white/60"
        />
      </div>

      {/* 03 · A R2 EM MOVIMENTO */}
      <section id="movimento" className="py-24 md:py-36" aria-labelledby="mov-title">
        <div className="container-r2">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <SectionHead index="03" eyebrow="A R2 em movimento" title={<span id="mov-title">Ideias em movimento. Experiências em cena.</span>}>
              Os acontecimentos mais recentes do grupo: casamentos, eventos esportivos, campanhas e produções.
            </SectionHead>
            <Button href="/eventos" variant="outline">
              Ver todos os eventos
            </Button>
          </div>
          <EventsGrid limit={6} />
        </div>
      </section>

      {/* 04 · PORTFÓLIO DO GRUPO */}
      <section id="portfolio" className="bg-surface py-24 md:py-36" aria-labelledby="port-title">
        <div className="container-r2">
          <SectionHead index="04" eyebrow="Portfólio do grupo" title={<span id="port-title">Trabalhos selecionados.</span>} className="mb-14">
            Uma seleção das três operações. Filtre por empresa e abra cada projeto para ver objetivo, conceito e imagens.
          </SectionHead>
          <PortfolioGrid />
        </div>
      </section>

      {/* 05 · MARCAS E PARCEIROS */}
      <section className="py-24 md:py-32" aria-labelledby="parc-title">
        <div className="container-r2">
          <SectionHead index="05" eyebrow="Marcas e parceiros" title={<span id="parc-title">Conexões que constroem grandes projetos.</span>} className="mb-12" />
          <PartnerMarquee partners={PARTNERS_COMPANY} label="Marcas parceiras da R2 Company (demonstrativas)" />
        </div>
      </section>

      {/* 06 · SOBRE (narrativa de scroll) */}
      <AboutNarrative />

      {/* 07 · FEEDBACKS */}
      <section className="py-24 md:py-36" aria-labelledby="fb-title">
        <div className="container-r2">
          <SectionHead index="07" eyebrow="Feedbacks" title={<span id="fb-title">Quem vive a experiência R2 tem histórias para contar.</span>} className="mb-16" />
          <TestimonialCarousel />
        </div>
      </section>

      {/* 08 · CTA FINAL */}
      <FinalCTA />
    </div>
  );
}
