import { MEDIA, type MediaItem } from "./media";

/** Serviços listados como CATEGORIAS DEMONSTRATIVAS, sujeitas à confirmação do escopo comercial. */
export type Service = { title: string; text: string; image: MediaItem };

export const WEEDING_SERVICES: Service[] = [
  { title: "Ensaio de casal", text: "Um ensaio leve e espontâneo para o casal se soltar diante da câmera e guardar a fase de vocês.", image: { src: "/media/wedding-r2/prewedding-04.webp", alt: "Noiva olhando para a câmera abraçada ao noivo" } },
  { title: "Pré-wedding", text: "Fotos antes do grande dia em um lugar que tenha a cara de vocês, prontas para o convite e as redes.", image: { src: "/media/wedding-r2/prewedding-08.webp", alt: "Casal sentado na grama ao pôr do sol com violão e livro" } },
  { title: "Making of", text: "Os preparativos do casal, os detalhes e a expectativa antes de subir ao altar.", image: { src: "/media/wedding-r2/detalhes-04.webp", alt: "Convites com laços de cetim laranja em uma cesta" } },
  { title: "Cerimônia", text: "Cada entrada, cada voto e cada lágrima registrados sem interferir no momento.", image: { src: "/media/wedding-r2/cerimonia-08.webp", alt: "Noivos se beijando diante do arco de flores com buquê colorido" } },
  { title: "Recepção", text: "A festa contada com ritmo: brindes, abraços, pista e os detalhes da decoração.", image: { src: "/media/wedding-r2/cerimonia-06.webp", alt: "Noivos saindo da cerimônia de mãos dadas entre os convidados" } },
  { title: "Storiemaker", text: "Stories e bastidores publicados durante o dia, para quem está longe também viver a festa.", image: { src: "/media/wedding-r2/detalhes-10.webp", alt: "Mãos dadas com a torre branca da igreja ao fundo" } },
];

export const WEEDING_GALLERY: (MediaItem & { category: string; ratio: "portrait" | "landscape" | "square" })[] = [
  { src: "/media/wedding-r2/cerimonia-01.webp", alt: "Noivos se beijando no altar sob tecidos e luzes, em preto e branco", category: "Cerimônia", ratio: "landscape" },
  { src: "/media/wedding-r2/detalhes-01.webp", alt: "Barra do vestido da noiva ao vento na areia da praia", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-01.webp", alt: "Casal caminhando de braços dados na praia", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/cerimonia-02.webp", alt: "Noiva entrando pelo corredor da cerimônia decorada com flores, em preto e branco", category: "Cerimônia", ratio: "landscape" },
  { src: "/media/wedding-r2/detalhes-02.webp", alt: "Casal de mãos dadas caminhando na areia entre as pedras", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-02.webp", alt: "Casal abraçado e sorrindo à beira-mar, em preto e branco", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/cerimonia-03.webp", alt: "Perfil dos noivos lado a lado durante a cerimônia, em preto e branco", category: "Cerimônia", ratio: "portrait" },
  { src: "/media/wedding-r2/detalhes-03.webp", alt: "Mão segurando uma foto antiga do casal", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-03.webp", alt: "Casal de mãos dadas na beira da praia vista de cima, em preto e branco", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/cerimonia-04.webp", alt: "Noiva tocando o ombro do noivo durante a cerimônia, em preto e branco", category: "Cerimônia", ratio: "landscape" },
  { src: "/media/wedding-r2/detalhes-04.webp", alt: "Convites com laços de cetim laranja em uma cesta", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-04.webp", alt: "Noiva olhando para a câmera abraçada ao noivo", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/cerimonia-05.webp", alt: "Noivos ajoelhados em oração no altar da igreja", category: "Cerimônia", ratio: "portrait" },
  { src: "/media/wedding-r2/detalhes-05.webp", alt: "Estandarte escrito Jesus nosso convidado de honra", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-05.webp", alt: "Casal com as testas encostadas, em preto e branco", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/cerimonia-06.webp", alt: "Noivos saindo da cerimônia de mãos dadas entre os convidados", category: "Cerimônia", ratio: "portrait" },
  { src: "/media/wedding-r2/detalhes-06.webp", alt: "Mãos do casal entrelaçadas diante do mar ao entardecer", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-06.webp", alt: "Casal dançando em salão clássico com piso de madeira", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/cerimonia-07.webp", alt: "Pétalas de flor sobre o véu da noiva, em preto e branco", category: "Cerimônia", ratio: "portrait" },
  { src: "/media/wedding-r2/detalhes-07.webp", alt: "Mãos dos noivos entrelaçadas, em preto e branco", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-07.webp", alt: "Casal sorrindo entre colunas brancas", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/cerimonia-08.webp", alt: "Noivos se beijando diante do arco de flores com buquê colorido", category: "Cerimônia", ratio: "portrait" },
  { src: "/media/wedding-r2/detalhes-08.webp", alt: "Mãos dos noivos se tocando durante a cerimônia", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-08.webp", alt: "Casal sentado na grama ao pôr do sol com violão e livro", category: "Pré-wedding", ratio: "landscape" },
  { src: "/media/wedding-r2/detalhes-09.webp", alt: "Mãos dos noivos com alianças junto ao vestido de renda", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-09.webp", alt: "Casal abraçado em campo aberto, em preto e branco", category: "Pré-wedding", ratio: "portrait" },
  { src: "/media/wedding-r2/detalhes-10.webp", alt: "Mãos dadas com a torre branca da igreja ao fundo", category: "Detalhes", ratio: "portrait" },
  { src: "/media/wedding-r2/prewedding-10.webp", alt: "Silhueta do casal diante de uma janela em arco, em preto e branco", category: "Pré-wedding", ratio: "portrait" },
];

/** Filmes demonstrativos. Preencha `videoSrc` (mp4 otimizado) para usar o vídeo real. */
export type Film = { id: string; title: string; subtitle: string; duration: string; frames: MediaItem[]; videoSrc?: string; youtubeId?: string };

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
  { id: "yt-sub17", title: "Bastidores Sub-17", subtitle: "Confiança vs VF4 · futebol", duration: "", youtubeId: "0TeOosct9jA", frames: [{ src: "/media/sports-r2/video-sub17.webp", alt: "Bastidores Sub-17, Confiança vs VF4" }] },
  { id: "yt-paulo-miranda", title: "DVD Paulo Miranda", subtitle: "Zagueiro · 2025", duration: "", youtubeId: "bj957J5eiWM", frames: [{ src: "/media/sports-r2/video-paulo-miranda.webp", alt: "DVD do zagueiro Paulo Miranda, 2025" }] },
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
