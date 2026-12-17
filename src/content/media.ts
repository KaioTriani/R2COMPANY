/**
 * Biblioteca de mídia demonstrativa.
 * Fotos livres do Unsplash usadas como placeholder até a entrega do material oficial.
 * Para trocar por arquivos do cliente: coloque o arquivo em /public/media/... e
 * use o caminho local (ex.: "/media/wedding/casal-01.webp") no lugar do id.
 */

export type MediaItem = { src: string; alt: string };

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const MEDIA = {
  /** Fotos oficiais enviadas pela R2 (dezembro de 2026). */
  r2: {
    wedding: { src: "/media/r2/wedding-beijo.webp", alt: "Noivos se beijando sob uma chuva de bolhas de sabão, em preto e branco" },
    sports: { src: "/media/r2/sports-comemoracao.webp", alt: "Jogador ajoelhado no gramado comemorando um gol" },
    creative: { src: "/media/r2/creative-fotografo.webp", alt: "Fotógrafo da R2 segurando a câmera em estúdio com luz azul" },
    wedding2: { src: "/media/r2/wedding-barco.webp", alt: "Casal observando um saxofonista tocando em um barco no rio, em preto e branco" },
    sports2: { src: "/media/r2/sports-dominio.webp", alt: "Jogador de camisa preta dominando a bola no peito durante a partida" },
    creative2: { src: "/media/r2/creative-retrato.webp", alt: "Integrante da R2 sorrindo em estúdio com luz azul" },
  },
  /** Fotos oficiais da R2 Wedding (public/media/wedding-r2). */
  wedding: {
    ring: { src: "/media/wedding-r2/detalhes-09.webp", alt: "Mãos dos noivos com alianças junto ao vestido de renda" },
    ceremonyOutdoor: { src: "/media/wedding-r2/cerimonia-01.webp", alt: "Noivos se beijando no altar sob tecidos e luzes, em preto e branco" },
    kiss: { src: "/media/wedding-r2/cerimonia-08.webp", alt: "Noivos se beijando diante do arco de flores com buquê colorido" },
    gazebo: { src: "/media/wedding-r2/cerimonia-02.webp", alt: "Noiva entrando pelo corredor da cerimônia decorada com flores, em preto e branco" },
    bouquet: { src: "/media/wedding-r2/detalhes-04.webp", alt: "Convites com laços de cetim laranja em uma cesta" },
    arch: { src: "/media/wedding-r2/cerimonia-06.webp", alt: "Noivos saindo da cerimônia de mãos dadas entre os convidados" },
    mountains: { src: "/media/wedding-r2/prewedding-03.webp", alt: "Casal de mãos dadas na beira da praia vista de cima, em preto e branco" },
    woodWall: { src: "/media/wedding-r2/cerimonia-05.webp", alt: "Noivos ajoelhados em oração no altar da igreja" },
    hands: { src: "/media/wedding-r2/detalhes-06.webp", alt: "Mãos do casal entrelaçadas diante do mar ao entardecer" },
    vineyard: { src: "/media/wedding-r2/prewedding-08.webp", alt: "Casal sentado na grama ao pôr do sol com violão e livro" },
    hill: { src: "/media/wedding-r2/prewedding-09.webp", alt: "Casal abraçado em campo aberto, em preto e branco" },
    beach: { src: "/media/wedding-r2/prewedding-01.webp", alt: "Casal caminhando de braços dados na praia" },
    graySuit: { src: "/media/wedding-r2/cerimonia-04.webp", alt: "Noiva tocando o ombro do noivo durante a cerimônia, em preto e branco" },
    bride: { src: "/media/wedding-r2/prewedding-07.webp", alt: "Casal sorrindo entre colunas brancas" },
    park: { src: "/media/wedding-r2/prewedding-02.webp", alt: "Casal abraçado e sorrindo à beira-mar, em preto e branco" },
    field: { src: "/media/wedding-r2/prewedding-05.webp", alt: "Casal com as testas encostadas, em preto e branco" },
    sunsetField: { src: "/media/wedding-r2/prewedding-04.webp", alt: "Noiva olhando para a câmera abraçada ao noivo" },
    walkField: { src: "/media/wedding-r2/detalhes-02.webp", alt: "Casal de mãos dadas caminhando na areia entre as pedras" },
  },
  /** Fotos oficiais da R2 Sports (public/media/sports-r2). */
  sports: {
    field: { src: "/media/sports-r2/sports-02.webp", alt: "Chuteiras rosa pisando na bola no gramado" },
    nightMatch: { src: "/media/sports-r2/sports-01.webp", alt: "Atleta de vermelho conduzindo a bola no gramado à noite" },
    ball: { src: "/media/sports-r2/sports-02.webp", alt: "Chuteiras rosa pisando na bola no gramado" },
    fans: { src: "/media/sports-r2/sports-08.webp", alt: "Jogadora sacando no vôlei com a torcida ao fundo" },
    aerial: { src: "/media/sports-r2/sports-11.webp", alt: "Jogador de branco conduzindo a bola em campo de várzea" },
    emptyStadium: { src: "/media/sports-r2/sports-06.webp", alt: "Detalhe do tênis e da meia de um atleta em quadra" },
    playing: { src: "/media/sports-r2/sports-03.webp", alt: "Goleira de azul batendo tiro de meta" },
    crowd: { src: "/media/sports-r2/sports-04.webp", alt: "Jogadora de rosa sorrindo e apontando para o céu" },
    track: { src: "/media/sports-r2/sports-05.webp", alt: "Jogadora de camisa azul-clara chutando a bola no campo" },
    cityRun: { src: "/media/sports-r2/sports-11.webp", alt: "Jogador de branco conduzindo a bola em campo de várzea" },
    ski: { src: "/media/sports-r2/sports-12.webp", alt: "Atleta dando uma bicicleta no futevôlei na areia" },
    groupRun: { src: "/media/sports-r2/sports-07.webp", alt: "Jogador de vôlei tocando a bola na rede da quadra" },
    raceBlur: { src: "/media/sports-r2/sports-09.webp", alt: "Atacante saltando para cortar a bola no vôlei" },
    hoop: { src: "/media/sports-r2/sports-10.webp", alt: "Jogadora atacando na rede durante partida de vôlei" },
    resting: { src: "/media/sports-r2/sports-13.webp", alt: "Atleta segurando a bola na quadra de areia" },
    nightRun: { src: "/media/sports-r2/sports-05.webp", alt: "Jogadora de camisa azul-clara chutando a bola no campo" },
    dunk: { src: "/media/sports-r2/sports-09.webp", alt: "Atacante saltando para cortar a bola no vôlei" },
  },
  studio: {
    chair: { src: u("1554941829-202a0b2403b8"), alt: "Cadeira dobrável preta sobre tela de pintura" },
    paint: { src: u("1501084817091-a4f3d1d19e07"), alt: "Parede com tintas e materiais de arte" },
    desk: { src: u("1758383965264-b871a14bfff5"), alt: "Mesa de trabalho criativo diante de janela ampla" },
    photoSet: { src: u("1767130298927-2df12c33e5d6"), alt: "Estúdio fotográfico com equipamentos de luz" },
    magazines: { src: u("1477120206578-46b3ca98a4e2"), alt: "Revistas expostas na parede de um estúdio" },
    mural: { src: u("1787724691064-22c08d59c049"), alt: "Pessoas diante de mural geométrico colorido" },
    plants: { src: u("1768471125958-78556538fadc"), alt: "Profissional trabalhando em estúdio com plantas" },
  },
  production: {
    clapRoad: { src: u("1485846234645-a62644f84728"), alt: "Claquete de filmagem na estrada" },
    soundstage: { src: u("1612544409025-e1f6a56c1152"), alt: "Equipe de filmagem em estúdio com luz e câmeras" },
    crewSky: { src: u("1782889187454-a568fe1f20e2"), alt: "Equipe com câmera de cinema sob céu nublado" },
    clapHand: { src: u("1515634928627-2a4e0dae3ddf"), alt: "Pessoa segurando claquete" },
    cameraCrew: { src: u("1632187981988-40f3cbaeef5e"), alt: "Equipe reunida em volta de uma câmera" },
    clapFace: { src: u("1594909122845-11baa439b7bf"), alt: "Mulher segurando claquete diante do rosto" },
    cinemaCam: { src: u("1759417501248-0aa9489dab3f"), alt: "Câmera de cinema montada em estúdio" },
    stageMusic: { src: u("1761163924901-2ed45af2c8c6"), alt: "Músicos se apresentando em palco" },
  },
  events: {
    auditorium: { src: u("1540575467063-178a50c2df87"), alt: "Plateia em auditório" },
    panel: { src: u("1582192730841-2a682d7375f9"), alt: "Painel de debate em palco com plateia" },
    speaker: { src: u("1762968274962-20c12e6e8ecd"), alt: "Palestrante se apresentando ao público" },
    screen: { src: u("1505373877841-8d25f7d46678"), alt: "Apresentação diante de um grande telão" },
    darkHall: { src: u("1769755409781-9e8924c57362"), alt: "Palestrante em salão com luz baixa" },
    bigAudience: { src: u("1773829020694-413e879d2957"), alt: "Palestrante diante de grande auditório" },
  },
} as const;
