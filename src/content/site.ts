/**
 * Configuração central do ecossistema R2.
 * Tudo que for dado oficial (contatos, endereço, redes) mora aqui
 * para ser trocado em um único lugar.
 */

export type BrandId = "company" | "weeding" | "sports" | "creative";
export type SubBrandId = Exclude<BrandId, "company">;

export const SITE = {
  name: "R2 Company",
  url: "https://www.r2company.com.br", // TODO: confirmar domínio oficial
  description:
    "A R2 Company reúne produção audiovisual, marketing esportivo e posicionamento de marca em um ecossistema criativo com três operações especializadas: R2 Weeding, R2 Sports e R2 Creative.",
  whatsapp: "5583991816116", // número publicado em r2creative.com.br
  whatsappMessage: "Olá, R2! Vim pelo site e quero conversar sobre um projeto.",
  instagram: "https://www.instagram.com/r2.creativee/",
  instagramHandle: "@r2.creativee",
  email: "contato@r2creative.com.br", // TODO: confirmar e-mail oficial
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
    tagline: "Um grupo. Três especialidades. Uma visão.",
    summary: "O grupo que conecta produção audiovisual, marketing esportivo e posicionamento de marca.",
    colors: { primary: "#185CFF", secondary: "#3154BA", tertiary: "#FFFFFF" },
    theme: { bg: "#04060D", surface: "#0A0F1F", fg: "#FFFFFF", muted: "rgba(255,255,255,.58)", accent: "#185CFF", accent2: "#3154BA", line: "rgba(255,255,255,.1)" },
    logo: { stack: "/brand/company-stack-mono.svg", horizontal: "/brand/company-h-mono.svg", ratioStack: 204.24 / 197.76, ratioH: 588 / 111.36 },
    cover: "photo-1612544409025-e1f6a56c1152",
  },
  weeding: {
    id: "weeding",
    name: "R2 Weeding",
    short: "Weeding",
    href: "/weeding",
    descriptor: "Fotografia e storymaker para casamentos",
    tagline: "Histórias que merecem ser eternizadas.",
    summary: "Fotografia e storymaker para casamentos, com olhar editorial e sensibilidade de cinema.",
    colors: { primary: "#C99A5B", secondary: "#08225F", tertiary: "#FFFFFF" },
    theme: { bg: "#061A4A", surface: "#08225F", fg: "#FBF7F1", muted: "rgba(251,247,241,.62)", accent: "#C99A5B", accent2: "#E3C08F", line: "rgba(201,154,91,.22)" },
    logo: { stack: "/brand/weeding-stack-mono.svg", horizontal: "/brand/weeding-h-mono.svg", ratioStack: 202.8 / 196.68, ratioH: 574.68 / 113.88 },
    cover: "photo-1583939003579-730e3918a45a",
  },
  sports: {
    id: "sports",
    name: "R2 Sports",
    short: "Sports",
    href: "/sports",
    descriptor: "Marketing esportivo",
    tagline: "Marcas que vivem o esporte.",
    summary: "Marketing esportivo, produção e experiências que conectam marcas ao universo do esporte.",
    colors: { primary: "#185CFF", secondary: "#C1FF72", tertiary: "#FF6200" },
    theme: { bg: "#05070C", surface: "#0C1120", fg: "#FFFFFF", muted: "rgba(255,255,255,.6)", accent: "#C1FF72", accent2: "#FF6200", line: "rgba(193,255,114,.16)" },
    logo: { stack: "/brand/sports-stack-mono.svg", horizontal: "/brand/sports-h-mono.svg", ratioStack: 188.4 / 181.92, ratioH: 508.44 / 114.24 },
    cover: "photo-1762013315117-1c8005ad2b41",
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
    logo: { stack: "/brand/creative-stack-mono.svg", horizontal: "/brand/creative-h-mono.svg", ratioStack: 187.32 / 176.88, ratioH: 592.32 / 115.32 },
    cover: "photo-1767130298927-2df12c33e5d6",
  },
};

export const SUB_BRANDS: SubBrandId[] = ["weeding", "sports", "creative"];

export function brandFromPath(pathname: string | null): BrandId {
  if (!pathname) return "company";
  if (pathname.startsWith("/weeding")) return "weeding";
  if (pathname.startsWith("/sports")) return "sports";
  if (pathname.startsWith("/creative")) return "creative";
  return "company";
}

export const NAV = [
  { label: "Início", href: "/" },
  { label: "A Company", href: "/company" },
  { label: "Weeding", href: "/weeding" },
  { label: "Sports", href: "/sports" },
  { label: "Creative", href: "/creative" },
  { label: "Eventos", href: "/eventos" },
  { label: "Contato", href: "/contato" },
];

/** Cor do logo sobre o fundo de cada ambiente. */
export const LOGO_COLOR: Record<BrandId, string> = {
  company: "#FFFFFF",
  weeding: "#C99A5B",
  sports: "#C1FF72",
  creative: "#185CFF",
};
/** Cor de destaque de cada submarca quando aparece sobre fundo escuro. */
export const ACCENT_ON_DARK: Record<BrandId, string> = {
  company: "#185CFF",
  weeding: "#C99A5B",
  sports: "#C1FF72",
  creative: "#5688FF",
};
