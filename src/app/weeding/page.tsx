import type { Metadata } from "next";
import { WeedingAbout, WeedingContact, WeedingFilms, WeedingGallery, WeedingHero, WeedingServices, WeedingStories } from "@/components/sections/weeding/Weeding";
import { BrandCrossLinks } from "@/components/sections/CrossLinks";

export const metadata: Metadata = {
  title: "R2 Weeding · Fotografia e storymaker para casamentos",
  description:
    "R2 Weeding: fotografia e storymaker para casamentos. Histórias reais, emoções eternas. Portfólio, filmes e orçamento. Uma empresa do grupo R2 Company.",
  alternates: { canonical: "/weeding" },
  openGraph: {
    title: "R2 Weeding · Histórias reais. Emoções eternas.",
    description: "Fotografia e storymaker para casamentos. Uma empresa do grupo R2 Company.",
    url: "/weeding",
    images: [{ url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&h=630&q=75", width: 1200, height: 630, alt: "Noivos se beijando" }],
  },
};

export default function WeedingPage() {
  return (
    <div data-brand="weeding" className="bg-bg text-fg">
      <WeedingHero />
      <WeedingAbout />
      <WeedingServices />
      <WeedingGallery />
      <WeedingFilms />
      <WeedingStories />
      <WeedingContact />
      <BrandCrossLinks current="weeding" />
    </div>
  );
}
