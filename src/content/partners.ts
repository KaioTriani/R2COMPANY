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

export const PARTNERS_SPORTS: Partner[] = [
  { name: "Pulso Sports", mark: "bars", style: "heavy" },
  { name: "Clube Atlântico", mark: "ring", style: "wide" },
  { name: "Liga Urbana", mark: "slash", style: "heavy" },
  { name: "Arena 83", mark: "square", style: "mono" },
  { name: "Instituto Movimento", mark: "triangle", style: "light" },
  { name: "Hidra Isotônicos", mark: "circle", style: "wide" },
  { name: "Tração Pneus", mark: "bars", style: "mono" },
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
