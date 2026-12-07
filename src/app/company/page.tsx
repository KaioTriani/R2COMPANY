import type { Metadata } from "next";
import { CompanyHero, CompanyHistory, CompanyPositioning, CompanyStructure } from "@/components/sections/company/Company";
import { FinalCTA } from "@/components/sections/home/Sections";

export const metadata: Metadata = {
  title: "A Company · História, estrutura e posicionamento",
  description:
    "Conheça a R2 Company: a história do grupo, a estrutura com três operações especializadas (R2 Weeding, R2 Sports e R2 Creative) e o posicionamento que as conecta.",
  alternates: { canonical: "/company" },
  openGraph: { title: "A R2 Company · Mais do que empresas. Um ecossistema criativo.", url: "/company" },
};

export default function CompanyPage() {
  return (
    <div data-brand="company" className="bg-bg text-fg">
      <CompanyHero />
      <CompanyHistory />
      <CompanyStructure />
      <CompanyPositioning />
      <FinalCTA />
    </div>
  );
}
