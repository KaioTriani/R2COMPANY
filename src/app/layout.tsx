import type { Metadata, Viewport } from "next";
import { Tektur, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE } from "@/content/site";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { TransitionProvider } from "@/components/motion/Transition";
import { Preloader } from "@/components/motion/Preloader";
import { Cursor } from "@/components/motion/Cursor";
import { Header, ScrollProgress, WhatsAppFab } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const tektur = Tektur({ subsets: ["latin"], variable: "--font-tektur", weight: ["400", "500", "600", "700", "800", "900"], display: "swap" });
// Fonte de apoio até a instalação dos arquivos licenciados da Neue Montreal (ver globals.css)
const body = Inter_Tight({ subsets: ["latin"], variable: "--font-body", weight: ["300", "400", "500", "600"], display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif-accent", weight: "400", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "R2 Company · Uma nova companhia. Diferentes mercados. Uma só identidade.",
    template: "%s · R2 Company",
  },
  description: SITE.description,
  applicationName: "R2 Company",
  keywords: ["R2 Company", "R2 Wedding", "R2 Sports", "R2 Creative", "produção audiovisual", "marketing esportivo", "posicionamento de marca", "fotografia de casamento", "Paraíba"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "R2 Company",
    title: "R2 Company · Uma nova companhia. Diferentes mercados. Uma só identidade.",
    description: SITE.description,
    images: [{ url: "https://images.unsplash.com/photo-1612544409025-e1f6a56c1152?auto=format&fit=crop&w=1200&h=630&q=75", width: 1200, height: 630, alt: "Set de produção audiovisual" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04060D",
  width: "device-width",
  initialScale: 1,
};

const brandBoot = `(function(){try{var p=location.pathname;var b=p.indexOf('/wedding')===0?'weeding':p.indexOf('/sports')===0?'sports':p.indexOf('/creative')===0?'creative':'company';document.documentElement.dataset.brand=b;if(sessionStorage.getItem('r2-preloaded'))document.documentElement.dataset.loaded='1';}catch(e){}})();`;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "R2 Company",
  url: SITE.url,
  logo: `${SITE.url}/brand/company-stack.svg`,
  description: SITE.description,
  sameAs: [SITE.instagram],
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: `+${SITE.whatsapp}`, availableLanguage: ["Portuguese"] }],
  subOrganization: [
    { "@type": "Organization", name: "R2 Wedding", url: `${SITE.url}/wedding`, description: "Fotografia e storymaker para casamentos" },
    { "@type": "Organization", name: "R2 Sports", url: `${SITE.url}/sports`, description: "Marketing esportivo" },
    { "@type": "Organization", name: "R2 Creative", url: `${SITE.url}/creative`, description: "Posicionamento de marca" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-brand="company" className={`${tektur.variable} ${body.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: brandBoot }} />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
          Pular para o conteúdo
        </a>
        <SmoothScroll />
        <TransitionProvider>
          <Preloader />
          <ScrollProgress />
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
          <WhatsAppFab />
        </TransitionProvider>
        <Cursor />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
