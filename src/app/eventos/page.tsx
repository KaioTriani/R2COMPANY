import type { Metadata } from "next";
import { EventsGrid } from "@/components/sections/shared";
import { FinalCTA } from "@/components/sections/home/Sections";
import { DemoNote } from "@/components/ui/primitives";
import { EventsHeading } from "./EventsHeading";

export const metadata: Metadata = {
  title: "Eventos e produções",
  description: "Panorama de eventos e produções recentes da R2 Company: casamentos, eventos esportivos, campanhas de marca, produções audiovisuais e ativações.",
  alternates: { canonical: "/eventos" },
  openGraph: { title: "Eventos e produções · R2 Company", url: "/eventos", images: [{ url: "/og-r2.jpg", width: 1200, height: 630, alt: "R2 Company" }] },
};

export default function EventosPage() {
  return (
    <div data-brand="company" className="bg-bg text-fg">
      <section className="pb-24 pt-36 md:pb-36 md:pt-44">
        <div className="container-r2">
          <EventsHeading />
          <div className="mb-10 mt-8">
            <DemoNote>Eventos, datas e locais ilustrativos para a demonstração</DemoNote>
          </div>
          <EventsGrid />
        </div>
      </section>
      <FinalCTA title="Seu evento pode ser o próximo." text="Casamento, jogo, lançamento ou convenção: conte o que vai acontecer e a R2 monta a cobertura certa." />
    </div>
  );
}
