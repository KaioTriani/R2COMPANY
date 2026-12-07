import type { Metadata } from "next";
import { CreativeHero, CreativeManifesto, CreativePartners, CreativePortfolio, CreativeProcess, CreativeServices } from "@/components/sections/creative/Creative";
import { FinalCTA } from "@/components/sections/home/Sections";
import { BrandCrossLinks } from "@/components/sections/CrossLinks";
import { MEDIA } from "@/content/media";

export const metadata: Metadata = {
  title: "R2 Creative · Posicionamento de marca",
  description:
    "R2 Creative: estratégia de marca, posicionamento, identidade visual, campanhas e direção de arte para empresas que querem ser lembradas. Uma empresa do grupo R2 Company.",
  alternates: { canonical: "/creative" },
  openGraph: {
    title: "R2 Creative · Criatividade que constrói marcas.",
    description: "Posicionamento de marca, estratégia e comunicação. Uma empresa do grupo R2 Company.",
    url: "/creative",
    images: [{ url: "https://images.unsplash.com/photo-1767130298927-2df12c33e5d6?auto=format&fit=crop&w=1200&h=630&q=75", width: 1200, height: 630, alt: "Estúdio fotográfico" }],
  },
};

export default function CreativePage() {
  return (
    <div data-brand="creative" className="bg-bg text-fg">
      <CreativeHero />
      <CreativeManifesto />
      <CreativeServices />
      <CreativeProcess />
      <CreativePortfolio />
      <CreativePartners />
      <div id="contato">
        <FinalCTA
          title="Sua marca merece ser lembrada."
          text="Conte onde sua marca está hoje e onde ela quer chegar. A R2 Creative desenha o caminho."
          cta="Desenvolva seu projeto com a R2 Creative"
          href="/contato?marca=creative"
          image={MEDIA.studio.desk}
        />
      </div>
      <BrandCrossLinks current="creative" />
    </div>
  );
}
