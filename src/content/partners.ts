/**
 * Marcas parceiras FICTÍCIAS, usadas só como placeholder visual.
 * Nenhuma delas representa parceria comercial real.
 * Para usar logos reais: preencha `logo` com o caminho do SVG em /public/partners/.
 */
export type Partner = {
  name: string;
  mark: "circle" | "square" | "triangle" | "bars" | "slash" | "ring" | "none";
  style: "wide" | "serif" | "mono" | "heavy" | "light";
  logo?: string;
};

export const PARTNERS_COMPANY: Partner[] = [
  { name: "Lume", mark: "circle", style: "heavy" },
  { name: "Atelier Norte", mark: "none", style: "serif" },
  { name: "Pulso", mark: "bars", style: "wide" },
  { name: "Verde Campo", mark: "triangle", style: "light" },
  { name: "Casa Cromia", mark: "square", style: "mono" },
  { name: "Atlântico", mark: "ring", style: "heavy" },
  { name: "Revista Ponto", mark: "none", style: "serif" },
  { name: "Orla Hotéis", mark: "slash", style: "wide" },
];

/** Times e parceiros reais da R2 Sports (escudos em /public/partners/times). */
export const PARTNERS_SPORTS: Partner[] = [
  { name: "VF4", mark: "none", style: "wide", logo: "/partners/times/time-01.webp" },
  { name: "Botafogo-PB", mark: "none", style: "wide", logo: "/partners/times/time-02.webp" },
  { name: "Auto Esporte Clube", mark: "none", style: "wide", logo: "/partners/times/time-03.webp" },
  { name: "Mixto Esporte Clube", mark: "none", style: "wide", logo: "/partners/times/time-04.webp" },
  { name: "Meninos de Cristo", mark: "none", style: "wide", logo: "/partners/times/time-05.webp" },
  { name: "FC Champagne Sport", mark: "none", style: "wide", logo: "/partners/times/time-06.webp" },
  { name: "Start Performance", mark: "none", style: "wide", logo: "/partners/times/time-07.webp" },
  { name: "Federação Paraibana de Futebol", mark: "none", style: "wide", logo: "/partners/times/time-08.webp" },
  { name: "Arena Univolei", mark: "none", style: "wide", logo: "/partners/times/time-09.webp" },
  { name: "Supercopa Categoria de Base", mark: "none", style: "wide", logo: "/partners/times/time-10.webp" },
  { name: "Circuito VF4 de Futebol de 7", mark: "none", style: "wide", logo: "/partners/times/time-11.webp" },
  { name: "Autocup", mark: "none", style: "wide", logo: "/partners/times/time-12.webp" },
];

export const PARTNERS_CREATIVE: Partner[] = [
  { name: "Atelier Norte", mark: "none", style: "serif" },
  { name: "Casa Cromia", mark: "square", style: "heavy" },
  { name: "Grupo Lume", mark: "circle", style: "wide" },
  { name: "Verde Campo", mark: "triangle", style: "light" },
  { name: "Revista Ponto", mark: "none", style: "serif" },
  { name: "Maré Arquitetura", mark: "slash", style: "mono" },
  { name: "Brisa Cosméticos", mark: "ring", style: "light" },
];
