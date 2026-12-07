import type { Metadata } from "next";
import { SportsAbout, SportsHero, SportsPartners, SportsPortfolio, SportsServices, SportsTicker } from "@/components/sections/sports/Sports";
import { FinalCTA } from "@/components/sections/home/Sections";
import { BrandCrossLinks } from "@/components/sections/CrossLinks";
import { MEDIA } from "@/content/media";

export const metadata: Metadata = {
  title: "R2 Sports · Marketing esportivo",
  description:
    "R2 Sports: marketing esportivo, produção audiovisual, cobertura de eventos e ativações que conectam marcas ao universo do esporte. Uma empresa do grupo R2 Company.",
  alternates: { canonical: "/sports" },
  openGraph: {
    title: "R2 Sports · O esporte é o palco. As marcas são as protagonistas.",
    description: "Marketing esportivo, produção e experiências. Uma empresa do grupo R2 Company.",
    url: "/sports",
    images: [{ url: "https://images.unsplash.com/photo-1762013315117-1c8005ad2b41?auto=format&fit=crop&w=1200&h=630&q=75", width: 1200, height: 630, alt: "Estádio lotado à noite" }],
  },
};

export default function SportsPage() {
  return (
    <div data-brand="sports" className="overflow-x-clip bg-bg text-fg">
      <SportsHero />
      <SportsAbout />
      <SportsTicker />
      <SportsServices />
      <SportsPortfolio />
      <SportsPartners />
      <div id="contato">
        <FinalCTA
          title="Vamos levar sua marca para o próximo nível?"
          text="Patrocínio, conteúdo, evento ou atleta: conte o desafio e a R2 Sports monta a jogada."
          cta="Fale com a R2 Sports"
          href="/contato?marca=sports"
          image={MEDIA.sports.crowd}
        />
      </div>
      <BrandCrossLinks current="sports" />
    </div>
  );
}
