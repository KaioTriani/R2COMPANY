import { MEDIA, type MediaItem } from "./media";
import type { SubBrandId } from "./site";

/** Eventos e produções ILUSTRATIVOS para a demonstração. Substituir pelos reais. */
export type EventItem = {
  id: string;
  title: string;
  brand: SubBrandId;
  category: string;
  date: string; // data ilustrativa
  location: string;
  excerpt: string;
  body: string;
  cover: MediaItem;
  gallery: MediaItem[];
  size: "xl" | "tall" | "wide" | "sm";
};

export const EVENTS: EventItem[] = [
  {
    id: "casamento-vinhedo",
    title: "Casamento no Vinhedo",
    brand: "weeding",
    category: "Cobertura de casamento",
    date: "Out 2026",
    location: "Serra, local ilustrativo",
    excerpt: "Do making of à festa: um dia inteiro contado em fotografia e storymaker.",
    body:
      "Cobertura completa com duas frentes: fotografia editorial e storymaker publicando os bastidores em tempo real para os convidados que não puderam estar presentes. O roteiro foi pensado junto com os noivos semanas antes do grande dia.",
    cover: MEDIA.wedding.vineyard,
    gallery: [MEDIA.wedding.vineyard, MEDIA.wedding.ring, MEDIA.wedding.bouquet, MEDIA.wedding.hands],
    size: "xl",
  },
  {
    id: "copa-regional",
    title: "Final da Copa Regional",
    brand: "sports",
    category: "Evento esportivo",
    date: "Set 2026",
    location: "Estádio, local ilustrativo",
    excerpt: "Cobertura de jogo, ativação de patrocinadores e conteúdo em tempo real.",
    body:
      "Uma operação de matchday: equipe de foto no gramado, vídeo vertical para as redes, ativação de marca na arquibancada e entregas de conteúdo minutos após cada lance decisivo.",
    cover: MEDIA.sports.nightMatch,
    gallery: [MEDIA.sports.nightMatch, MEDIA.sports.fans, MEDIA.sports.playing, MEDIA.sports.crowd],
    size: "tall",
  },
  {
    id: "lancamento-marca",
    title: "Reposicionamento Atelier Norte",
    brand: "creative",
    category: "Campanha de posicionamento",
    date: "Ago 2026",
    location: "Projeto demonstrativo",
    excerpt: "Nova narrativa, nova identidade e uma campanha de lançamento em três atos.",
    body:
      "Projeto ilustrativo de reposicionamento: diagnóstico de marca, plataforma de comunicação, identidade visual e uma campanha de lançamento com fotografia publicitária própria.",
    cover: MEDIA.studio.photoSet,
    gallery: [MEDIA.studio.photoSet, MEDIA.studio.desk, MEDIA.studio.magazines, MEDIA.studio.paint],
    size: "wide",
  },
  {
    id: "filme-institucional",
    title: "Filme Institucional em Estúdio",
    brand: "creative",
    category: "Produção audiovisual",
    date: "Jul 2026",
    location: "Estúdio, local ilustrativo",
    excerpt: "Roteiro, direção e set completo para um filme de marca.",
    body:
      "Produção audiovisual com pré-produção, roteiro, direção de fotografia e pós. Material pensado para versões de 60s, 30s e cortes verticais.",
    cover: MEDIA.production.soundstage,
    gallery: [MEDIA.production.soundstage, MEDIA.production.cinemaCam, MEDIA.production.clapFace, MEDIA.production.cameraCrew],
    size: "sm",
  },
  {
    id: "summit-negocios",
    title: "Summit de Negócios",
    brand: "creative",
    category: "Evento corporativo",
    date: "Jun 2026",
    location: "Centro de convenções, ilustrativo",
    excerpt: "Cobertura de palco, painéis e conteúdo para as redes do evento.",
    body:
      "Cobertura de evento corporativo com fotografia de palco, entrevistas rápidas com palestrantes e um vídeo resumo entregue no encerramento.",
    cover: MEDIA.events.bigAudience,
    gallery: [MEDIA.events.bigAudience, MEDIA.events.panel, MEDIA.events.speaker, MEDIA.events.screen],
    size: "sm",
  },
  {
    id: "ativacao-corrida",
    title: "Ativação Corrida Noturna",
    brand: "sports",
    category: "Ativação de marca",
    date: "Mai 2026",
    location: "Circuito urbano, ilustrativo",
    excerpt: "Uma marca patrocinadora vivendo a prova do aquecimento à chegada.",
    body:
      "Ativação de patrocinador em prova de rua: estrutura de marca na largada, cobertura dos atletas ao longo do percurso e conteúdo pós-prova para a comunidade de corredores.",
    cover: MEDIA.sports.nightRun,
    gallery: [MEDIA.sports.nightRun, MEDIA.sports.cityRun, MEDIA.sports.raceBlur, MEDIA.sports.groupRun],
    size: "wide",
  },
  {
    id: "casamento-praia",
    title: "Pôr do Sol na Praia",
    brand: "weeding",
    category: "Cobertura de casamento",
    date: "Abr 2026",
    location: "Litoral, local ilustrativo",
    excerpt: "Cerimônia pé na areia registrada com luz natural e filme curto.",
    body:
      "Casamento intimista ao entardecer. Fotografia com luz natural e um filme curto de lembrança entregue aos noivos.",
    cover: MEDIA.wedding.beach,
    gallery: [MEDIA.wedding.beach, MEDIA.wedding.sunsetField, MEDIA.wedding.arch, MEDIA.wedding.bride],
    size: "tall",
  },
  {
    id: "basquete-arena",
    title: "Noite de Basquete na Arena",
    brand: "sports",
    category: "Produção audiovisual",
    date: "Mar 2026",
    location: "Arena, local ilustrativo",
    excerpt: "Conteúdo de atleta e bastidores de uma noite de jogo.",
    body:
      "Produção de conteúdo focada em atletas: aquecimento, vestiário e quadra, com edição pensada para redes sociais.",
    cover: MEDIA.sports.dunk,
    gallery: [MEDIA.sports.dunk, MEDIA.sports.hoop, MEDIA.sports.resting, MEDIA.sports.track],
    size: "sm",
  },
];
