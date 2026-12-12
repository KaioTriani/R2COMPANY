import type { Metadata } from "next";
import { WeedingAbout, WeedingContact, WeedingGallery, WeedingHero, WeedingServices } from "@/components/sections/weeding/Weeding";
import { BrandCrossLinks } from "@/components/sections/CrossLinks";

export const metadata: Metadata = {
  title: "R2 Wedding · Fotografia e storymaker para casamentos",
  description:
    "R2 Wedding: fotografia e storymaker para casamentos. Histórias reais, emoções eternas. Portfólio e orçamento. Uma empresa do grupo R2 Company.",
  alternates: { canonical: "/wedding" },
  openGraph: {
    title: "R2 Wedding · Histórias reais. Emoções eternas.",
    description: "Fotografia e storymaker para casamentos. Uma empresa do grupo R2 Company.",
    url: "/wedding",
    images: [{ url: "/media/wedding-r2/cerimonia-01.webp", width: 1600, height: 1067, alt: "Noivos se beijando no altar" }],
  },
};

export default function WeedingPage() {
  return (
    <div data-brand="weeding" className="bg-bg text-fg">
      <WeedingHero />
      <WeedingAbout />
      <WeedingServices />
      <WeedingGallery />
      <WeedingContact />
      <BrandCrossLinks current="weeding" />
    </div>
  );
}
