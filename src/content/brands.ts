import { MEDIA, type MediaItem } from "./media";

/** Serviços listados como CATEGORIAS DEMONSTRATIVAS, sujeitas à confirmação do escopo comercial. */
export type Service = { title: string; text: string; image: MediaItem };

export const WEEDING_SERVICES: Service[] = [
  { title: "Fotografia de casamento", text: "Olhar editorial do making of à saída dos noivos, com tratamento de cor autoral.", image: MEDIA.wedding.kiss },
  { title: "Storymaker", text: "Stories e bastidores publicados durante o dia, para quem está longe também viver a festa.", image: MEDIA.wedding.hands },
  { title: "Cobertura de cerimônia", text: "Cada entrada, cada voto, cada lágrima registrada sem interferir no momento.", image: MEDIA.wedding.arch },
  { title: "Cobertura de recepção", text: "A festa contada com ritmo: brindes, pista, abraços e os detalhes da decoração.", image: MEDIA.wedding.gazebo },
  { title: "Produção de vídeos", text: "Filmes de casamento com linguagem de cinema, trilha e narrativa própria.", image: MEDIA.wedding.sunsetField },
  { title: "Registros especiais", text: "Pré-wedding, ensaios e momentos que antecedem e prolongam o grande dia.", image: MEDIA.wedding.vineyard },
];

export const WEEDING_GALLERY: (MediaItem & { category: string; ratio: "portrait" | "landscape" | "square" })[] = [
  { ...MEDIA.wedding.kiss, category: "Cerimônia", ratio: "portrait" },
  { ...MEDIA.wedding.vineyard, category: "Ensaios", ratio: "landscape" },
  { ...MEDIA.wedding.ring, category: "Detalhes", ratio: "square" },
  { ...MEDIA.wedding.bride, category: "Making of", ratio: "portrait" },
  { ...MEDIA.wedding.mountains, category: "Cerimônia", ratio: "landscape" },
  { ...MEDIA.wedding.hands, category: "Detalhes", ratio: "portrait" },
  { ...MEDIA.wedding.beach, category: "Ensaios", ratio: "landscape" },
  { ...MEDIA.wedding.bouquet, category: "Detalhes", ratio: "portrait" },
  { ...MEDIA.wedding.hill, category: "Ensaios", ratio: "portrait" },
  { ...MEDIA.wedding.arch, category: "Cerimônia", ratio: "landscape" },
  { ...MEDIA.wedding.graySuit, category: "Cerimônia", ratio: "portrait" },
  { ...MEDIA.wedding.gazebo, category: "Recepção", ratio: "landscape" },
  { ...MEDIA.wedding.park, category: "Ensaios", ratio: "portrait" },
  { ...MEDIA.wedding.woodWall, category: "Making of", ratio: "portrait" },
  { ...MEDIA.wedding.ceremonyOutdoor, category: "Recepção", ratio: "landscape" },
  { ...MEDIA.wedding.walkField, category: "Ensaios", ratio: "landscape" },
  { ...MEDIA.wedding.sunsetField, category: "Ensaios", ratio: "portrait" },
  { ...MEDIA.wedding.field, category: "Cerimônia", ratio: "landscape" },
];

/** Filmes demonstrativos. Preencha `videoSrc` (mp4 otimizado) para usar o vídeo real. */
export type Film = { id: string; title: string; subtitle: string; duration: string; frames: MediaItem[]; videoSrc?: string };

export const WEEDING_FILMS: Film[] = [
  { id: "film-marina-joao", title: "Marina & João", subtitle: "Filme do casamento · campo", duration: "03:42", frames: [MEDIA.wedding.field, MEDIA.wedding.walkField, MEDIA.wedding.hands, MEDIA.wedding.sunsetField] },
  { id: "film-clara-pedro", title: "Clara & Pedro", subtitle: "Filme curto · praia", duration: "01:58", frames: [MEDIA.wedding.beach, MEDIA.wedding.arch, MEDIA.wedding.bride, MEDIA.wedding.ring] },
  { id: "film-lia-rafael", title: "Lia & Rafael", subtitle: "Trailer · cerimônia clássica", duration: "02:15", frames: [MEDIA.wedding.kiss, MEDIA.wedding.gazebo, MEDIA.wedding.bouquet, MEDIA.wedding.graySuit] },
];

export const SPORTS_SERVICES: Service[] = [
  { title: "Marketing esportivo", text: "Estratégia para marcas que querem ocupar o esporte com propósito e consistência.", image: MEDIA.sports.fans },
  { title: "Gestão de imagem", text: "Posicionamento e presença digital para atletas, clubes e organizações.", image: MEDIA.sports.track },
  { title: "Produção audiovisual esportiva", text: "Filmes, séries e cortes verticais com a velocidade que o esporte pede.", image: MEDIA.sports.dunk },
  { title: "Cobertura de eventos", text: "Foto e vídeo em tempo real, do aquecimento ao apito final.", image: MEDIA.sports.nightMatch },
  { title: "Ativações de marca", text: "Experiências que colocam patrocinadores dentro da história do evento.", image: MEDIA.sports.nightRun },
  { title: "Conteúdo para atletas e organizações", text: "Rotina, bastidores e conquistas transformados em narrativa.", image: MEDIA.sports.resting },
  { title: "Campanhas publicitárias", text: "Conceito, produção e entrega de campanhas com linguagem esportiva.", image: MEDIA.sports.emptyStadium },
];

export const SPORTS_FILMS: Film[] = [
  { id: "sports-reel", title: "Reel R2 Sports", subtitle: "Montagem demonstrativa", duration: "01:00", frames: [MEDIA.sports.nightMatch, MEDIA.sports.dunk, MEDIA.sports.nightRun, MEDIA.sports.fans, MEDIA.sports.raceBlur] },
];

export const CREATIVE_SERVICES: Service[] = [
  { title: "Estratégia de marca", text: "Diagnóstico, propósito e plataforma de marca para orientar todas as decisões.", image: MEDIA.studio.desk },
  { title: "Posicionamento", text: "O lugar que a sua marca quer ocupar na mente do público, dito com clareza.", image: MEDIA.studio.magazines },
  { title: "Identidade visual", text: "Sistemas visuais pensados para durar e funcionar em qualquer ponto de contato.", image: MEDIA.studio.mural },
  { title: "Planejamento de comunicação", text: "Calendário, canais e mensagens organizados a partir do posicionamento.", image: MEDIA.studio.plants },
  { title: "Campanhas publicitárias", text: "Ideias com conceito, do roteiro à veiculação.", image: MEDIA.studio.photoSet },
  { title: "Produção de conteúdo", text: "Foto, vídeo e design para manter a marca presente com qualidade.", image: MEDIA.production.cinemaCam },
  { title: "Direção de arte", text: "O cuidado com cada imagem para que tudo pareça vir do mesmo lugar.", image: MEDIA.studio.paint },
];

export const CREATIVE_PROCESS = [
  { step: "01", title: "Escuta", text: "Entender o negócio, o público e o que a marca quer deixar de ser." },
  { step: "02", title: "Diagnóstico", text: "Mapear concorrência, percepção atual e oportunidades de território." },
  { step: "03", title: "Posicionamento", text: "Definir a ideia central, a promessa e o tom de voz da marca." },
  { step: "04", title: "Expressão", text: "Traduzir a estratégia em identidade, campanhas e conteúdo." },
];
