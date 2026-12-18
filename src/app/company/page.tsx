import type { Metadata } from "next";
import { CompanyHistory, CompanyPositioning } from "@/components/sections/company/Company";
import { FinalCTA } from "@/components/sections/home/Sections";

export const metadata: Metadata = {
  title: "Sobre nós · Missão, visão e valores",
  description:
    "Há 6 anos contando histórias em João Pessoa (PB). Conheça a R2 Company, as frentes R2 Creative, R2 Sports e R2 Wedding, e a nossa missão, visão e valores.",
  alternates: { canonical: "/company" },
  openGraph: { title: "R2 Company · Toda história merece ser bem contada.", url: "/company", images: [{ url: "/og-r2.jpg", width: 1200, height: 630, alt: "R2 Company" }] },
};

export default function CompanyPage() {
  return (
    <div data-brand="company" className="bg-bg text-fg">
      <CompanyHistory />
      <CompanyPositioning />
      <FinalCTA />
    </div>
  );
}
