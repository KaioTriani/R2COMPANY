/**
 * Configuração central do ecossistema R2.
 * Tudo que for dado oficial (contatos, endereço, redes) mora aqui
 * para ser trocado em um único lugar.
 */

export type BrandId = "company" | "weeding" | "sports" | "creative";
export type SubBrandId = Exclude<BrandId, "company">;

export const SITE = {
  name: "R2 Company",
  url: "https://r2companyy.com.br",
  description:
    "A R2 Company reúne produção audiovisual, marketing esportivo e posicionamento de marca em um ecossistema criativo com três operações especializadas: R2 Wedding, R2 Sports e R2 Creative.",
  whatsapp: "5583991816116", // número publicado em r2creative.com.br
  whatsappMessage: "Olá, R2! Vim pelo site e quero conversar sobre um projeto.",
  instagram: "https://www.instagram.com/r2.companyy/",
  instagramHandle: "@r2.companyy",
  email: "contato.r2companyy@gmail.com",
  address: null as string | null, // TODO: endereço ainda não fornecido
  region: "Paraíba, Brasil",
};

export function whatsappLink(message: string = SITE.whatsappMessage) {
  return `https://api.whatsapp.com/send?phone=${SITE.whatsapp}&text=${encodeURIComponent(message)}`;
}

export type Brand = {
  id: BrandId;
  name: string;
  short: string;
  href: string;
  descriptor: string;
  tagline: string;
  summary: string;
  colors: { primary: string; secondary: string; tertiary: string };
  /** Paleta de interface usada em cada ambiente */
  theme: { bg: string; surface: string; fg: string; muted: string; accent: string; accent2: string; line: string };
  logo: { stack: string; horizontal: string; ratioStack: number; ratioH: number };
  cover: string;
};

export const BRANDS: Record<BrandId, Brand> = {
  company: {
    id: "company",
    name: "R2 Company",
    short: "Company",
    href: "/",
    descriptor: "Produtora e social media",
    tagline: "Uma nova companhia. Diferentes mercados. Uma só identidade.",
    summary: "O grupo que conecta produção audiovisual, marketing esportivo e posicionamento de marca.",
    colors: { primary: "#185CFF", secondary: "#3154BA", tertiary: "#FFFFFF" },
    theme: { bg: "#04060D", surface: "#0A0F1F", fg: "#FFFFFF", muted: "rgba(255,255,255,.58)", accent: "#185CFF", accent2: "#3154BA", line: "rgba(255,255,255,.1)" },
    logo: { stack: "/brand/company-stack.png", horizontal: "/brand/company-h.png", ratioStack: 993 / 953, ratioH: 1484 / 320 },
    cover: "photo-1612544409025-e1f6a56c1152",
  },
  weeding: {
    id: "weeding",
    name: "R2 Wedding",
    short: "Wedding",
    href: "/wedding",
    descriptor: "Fotografia e storymaker para casamentos",
    tagline: "Histórias que merecem ser eternizadas.",
    summary: "Fotografia e storymaker para casamentos, com olhar editorial e sensibilidade de cinema.",
    colors: { primary: "#C99A5B", secondary: "#08225F", tertiary: "#FFFFFF" },
    theme: { bg: "#061A4A", surface: "#08225F", fg: "#FBF7F1", muted: "rgba(251,247,241,.62)", accent: "#C99A5B", accent2: "#E3C08F", line: "rgba(201,154,91,.22)" },
    logo: { stack: "/brand/wedding-stack.png", horizontal: "/brand/wedding-h.png", ratioStack: 898 / 870, ratioH: 1397 / 320 },
    cover: "/media/wedding-r2/cerimonia-08.webp",
  },
  sports: {
    id: "sports",
    name: "R2 Sports",
    short: "Sports",
    href: "/sports",
    descriptor: "Marketing esportivo",
    tagline: "Marcas que vivem o esporte.",
    summary: "Marketing esportivo, produção e experiências que conectam marcas ao universo do esporte.",
    colors: { primary: "#FF6200", secondary: "#FFFFFF", tertiary: "#05070C" },
    theme: { bg: "#05070C", surface: "#0C1120", fg: "#FFFFFF", muted: "rgba(255,255,255,.6)", accent: "#FF6200", accent2: "#FF6200", line: "rgba(193,255,114,.16)" },
    logo: { stack: "/brand/sports-stack.png", horizontal: "/brand/sports-h.png", ratioStack: 997 / 961, ratioH: 1461 / 320 },
    cover: "/media/sports-r2/sports-04.webp",
  },
  creative: {
    id: "creative",
    name: "R2 Creative",
    short: "Creative",
    href: "/creative",
    descriptor: "Posicionamento de marca",
    tagline: "Marcas não nascem referências. Elas são construídas.",
    summary: "Posicionamento de marca, estratégia e comunicação para empresas que querem ser lembradas.",
    colors: { primary: "#185CFF", secondary: "#5688FF", tertiary: "#FFFFFF" },
    theme: { bg: "#F4F5F8", surface: "#FFFFFF", fg: "#0A1230", muted: "rgba(10,18,48,.6)", accent: "#185CFF", accent2: "#5688FF", line: "rgba(10,18,48,.12)" },
    logo: { stack: "/brand/creative-stack.png", horizontal: "/brand/creative-h.png", ratioStack: 1014 / 944, ratioH: 1514 / 320 },
    cover: "/media/r2/creative-fotografo.webp",
  },
};

export const SUB_BRANDS: SubBrandId[] = ["weeding", "sports", "creative"];

/** Instagram oficial de cada empresa do grupo. */
export const INSTAGRAM: Record<BrandId, { handle: string; url: string }> = {
  company: { handle: "@r2.companyy", url: "https://www.instagram.com/r2.companyy/" },
  weeding: { handle: "@r2.weddingg", url: "https://www.instagram.com/r2.weddingg/" },
  sports: { handle: "@r2.sportss", url: "https://www.instagram.com/r2.sportss/" },
  creative: { handle: "@r2.creativee", url: "https://www.instagram.com/r2.creativee/" },
};

export function brandFromPath(pathname: string | null): BrandId {
  if (!pathname) return "company";
  if (pathname.startsWith("/wedding")) return "weeding";
  if (pathname.startsWith("/sports")) return "sports";
  if (pathname.startsWith("/creative")) return "creative";
  return "company";
}

export const NAV = [
  { label: "Início", href: "/" },
  { label: "Company", href: "/company" },
  { label: "Wedding", href: "/wedding" },
  { label: "Sports", href: "/sports" },
  { label: "Creative", href: "/creative" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Contato", href: "/contato" },
];

/** Cor do logo sobre o fundo de cada ambiente. */
export const LOGO_COLOR: Record<BrandId, string> = {
  company: "#FFFFFF",
  weeding: "#C99A5B",
  sports: "#FF6200",
  creative: "#185CFF",
};
/** Cor de destaque de cada submarca quando aparece sobre fundo escuro. */
export const ACCENT_ON_DARK: Record<BrandId, string> = {
  company: "#185CFF",
  weeding: "#C99A5B",
  sports: "#FF6200",
  creative: "#5688FF",
};
