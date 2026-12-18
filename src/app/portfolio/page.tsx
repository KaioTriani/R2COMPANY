import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/sections/shared";
import { FinalCTA } from "@/components/sections/home/Sections";
import { DemoNote } from "@/components/ui/primitives";
import { PortfolioHeading } from "./PortfolioHeading";

export const metadata: Metadata = {
  title: "Portfólio",
  description: "Portfólio da R2 Company: casamentos da R2 Wedding, marketing esportivo da R2 Sports e posicionamento de marca da R2 Creative.",
  alternates: { canonical: "/portfolio" },
  openGraph: { title: "Portfólio · R2 Company", url: "/portfolio", images: [{ url: "/og-r2.jpg", width: 1200, height: 630, alt: "R2 Company" }] },
};

export default function PortfolioPage() {
  return (
    <div data-brand="company" className="bg-bg text-fg">
      <section className="pb-24 pt-36 md:pb-36 md:pt-44">
        <div className="container-r2">
          <PortfolioHeading />
          <div className="mb-10 mt-8">
            <DemoNote>Projetos ilustrativos até a entrada do portfólio oficial</DemoNote>
          </div>
          <PortfolioGrid />
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}
