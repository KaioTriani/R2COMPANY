import type { SubBrandId } from "./site";

/** Depoimentos DEMONSTRATIVOS. Substituir por avaliações reais antes da publicação. */
export type Testimonial = {
  name: string;
  role: string;
  brand: SubBrandId;
  quote: string;
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marina S.",
    role: "Noiva · Casamento no campo",
    brand: "weeding",
    initials: "MS",
    quote:
      "A gente quase não percebia a equipe durante a festa, mas quando vimos as fotos estava tudo lá: cada abraço, cada olhar. Revivemos o dia inteiro.",
  },
  {
    name: "Rodrigo A.",
    role: "Diretor de marketing · Clube Atlântico",
    brand: "sports",
    initials: "RA",
    quote:
      "Eles entendem o tempo do esporte. O conteúdo do jogo estava pronto enquanto a torcida ainda estava no estádio.",
  },
  {
    name: "Helena M.",
    role: "Fundadora · Atelier Norte",
    brand: "creative",
    initials: "HM",
    quote:
      "Antes a gente tinha uma marca bonita. Depois do trabalho com a R2 Creative, passamos a ter uma marca com algo a dizer.",
  },
  {
    name: "Clara e Pedro",
    role: "Casal · Cerimônia na praia",
    brand: "weeding",
    initials: "CP",
    quote:
      "O filme do nosso casamento é a coisa que mais assistimos. Toda vez alguém da família pede para ver de novo.",
  },
  {
    name: "Bruno T.",
    role: "Organizador · Corrida noturna",
    brand: "sports",
    initials: "BT",
    quote:
      "A ativação do patrocinador virou parte da prova. Os atletas queriam foto no espaço da marca.",
  },
  {
    name: "Fernanda L.",
    role: "Gerente de comunicação · Grupo Lume",
    brand: "creative",
    initials: "FL",
    quote:
      "O processo foi claro do diagnóstico à entrega. Hoje o time inteiro sabe explicar o que a marca é.",
  },
];
