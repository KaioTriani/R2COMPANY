import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { ContactChannels, ContactHeading } from "./ContactBlocks";

export const metadata: Metadata = {
  title: "Contato",
  description: "Central de contato da R2 Company. Fale com a R2 Wedding, a R2 Sports ou a R2 Creative por WhatsApp, Instagram, e-mail ou formulário.",
  alternates: { canonical: "/contato" },
  openGraph: { title: "Contato · R2 Company", url: "/contato", images: [{ url: "/og-r2.jpg", width: 1200, height: 630, alt: "R2 Company" }] },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contato R2 Company",
  description: "Central de contato e solicitações comerciais da R2 Company.",
};

export default function ContatoPage() {
  return (
    <div data-brand="company" className="bg-bg text-fg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />
      <section className="pb-24 pt-36 md:pb-36 md:pt-44">
        <div className="container-r2">
          <ContactHeading />
          <div className="mt-16 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-[28px] border border-line bg-surface p-6 md:p-10">
                <ContactForm title="Solicitação comercial" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <ContactChannels />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
