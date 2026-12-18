import type { Metadata } from "next";
import { CreativeCTA, CreativeHero, CreativeManifesto, CreativePartners, CreativePortfolio, CreativeProcess, CreativeServices } from "@/components/sections/creative/Creative";
import { BrandCrossLinks } from "@/components/sections/CrossLinks";

export const metadata: Metadata = {
  title: "R2 Creative · Posicionamento de marca",
  description:
    "R2 Creative: estratégia de marca, posicionamento, identidade visual, campanhas e direção de arte para empresas que querem ser lembradas. Uma empresa do grupo R2 Company.",
  alternates: { canonical: "/creative" },
  openGraph: {
    title: "R2 Creative · Posicionando você e sua marca no digital.",
    description: "Posicionamento de marca, estratégia e comunicação. Uma empresa do grupo R2 Company.",
    url: "/creative",
    images: [{ url: "/og-r2.jpg", width: 1200, height: 630, alt: "R2 Company" }],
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
        <CreativeCTA />
      </div>
      <BrandCrossLinks current="creative" />
    </div>
  );
}
