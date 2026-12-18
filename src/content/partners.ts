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
  /** Empresa real (sem logo): mostra só o nome, sem selo de demonstrativo. */
  real?: boolean;
};

/** Empresas e times atendidos pela R2 Company (mesmos escudos da Sports). */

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

/** Empresas atendidas pela R2 Creative (só os nomes, na fonte da marca). */
export const PARTNERS_CREATIVE: Partner[] = [
  { name: "Sea Offices", mark: "none", style: "heavy", real: true },
  { name: "Líder Imobiliária", mark: "none", style: "heavy", real: true },
  { name: "Vivari Coworking", mark: "none", style: "heavy", real: true },
  { name: "Oficina Auto Stilo", mark: "none", style: "heavy", real: true },
  { name: "Demelo Advocacia", mark: "none", style: "heavy", real: true },
  { name: "Meridiano Engenharia", mark: "none", style: "heavy", real: true },
  { name: "HL Advocacia", mark: "none", style: "heavy", real: true },
  { name: "TV Cabo Branco", mark: "none", style: "heavy", real: true },
  { name: "Sebrae Paraíba", mark: "none", style: "heavy", real: true },
  { name: "SLC Barbearia", mark: "none", style: "heavy", real: true },
  { name: "TV Paraíba", mark: "none", style: "heavy", real: true },
  { name: "Eduskills", mark: "none", style: "heavy", real: true },
  { name: "Jhon Auto Center", mark: "none", style: "heavy", real: true },
  { name: "Léo Madeiras", mark: "none", style: "heavy", real: true },
  { name: "Pulmonar Diagnósticos", mark: "none", style: "heavy", real: true },
  { name: "Eduarda Oliveira Corretora", mark: "none", style: "heavy", real: true },
];

/** Todas as empresas atendidas pela R2 Company: times + empresas (logos em /public/partners). */
export const PARTNERS_COMPANY: Partner[] = [
  ...PARTNERS_SPORTS,
  { name: "Vivari Saúde e Bem-Estar", mark: "none", style: "wide", logo: "/partners/empresas/empresa-13.webp" },
  { name: "Meridiano Engenharia", mark: "none", style: "wide", logo: "/partners/empresas/empresa-14.webp" },
  { name: "Demelo Advocacia", mark: "none", style: "wide", logo: "/partners/empresas/empresa-15.webp" },
  { name: "Sea Offices", mark: "none", style: "wide", logo: "/partners/empresas/empresa-16.webp" },
  { name: "ZionHub", mark: "none", style: "wide", logo: "/partners/empresas/empresa-17.webp" },
  { name: "TV Cabo Branco e TV Paraíba", mark: "none", style: "wide", logo: "/partners/empresas/empresa-18.webp" },
  { name: "Sara Raquel Assessoria e Cerimonial", mark: "none", style: "wide", logo: "/partners/empresas/empresa-19.webp" },
  { name: "Grupo New", mark: "none", style: "wide", logo: "/partners/empresas/empresa-20.webp" },
  { name: "Jhon Auto Center", mark: "none", style: "wide", logo: "/partners/empresas/empresa-21.webp" },
  { name: "Unipê", mark: "none", style: "wide", logo: "/partners/empresas/empresa-22.webp" },
  { name: "Sebrae", mark: "none", style: "wide", logo: "/partners/empresas/empresa-23.webp" },
  { name: "Pulmonar Clínica e Diagnóstico", mark: "none", style: "wide", logo: "/partners/empresas/empresa-24.webp" },
  { name: "Eduskills", mark: "none", style: "wide", logo: "/partners/empresas/empresa-25.webp" },
  { name: "Eduarda Oliveira Corretora", mark: "none", style: "wide", logo: "/partners/empresas/empresa-26.webp" },
  { name: "The Hub Virtual Reality", mark: "none", style: "wide", logo: "/partners/empresas/empresa-27.webp" },
  { name: "Helder Loureiro Advocacia", mark: "none", style: "wide", logo: "/partners/empresas/empresa-28.webp" },
  { name: "SLC Barbearia", mark: "none", style: "wide", logo: "/partners/empresas/empresa-29.webp" },
  { name: "Léo Madeiras", mark: "none", style: "wide", logo: "/partners/empresas/empresa-30.webp" },
  { name: "Lubrificar", mark: "none", style: "wide", logo: "/partners/empresas/empresa-31.webp" },
];
