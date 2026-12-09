import type { Attraction, Expedition, FaqItem, SeasonMonth } from '../types/expedition';

export const BRAND_INFO = {
  name: 'Jatobá Expedições',
  handle: '@jatobaexpedicoes',
  instagramUrl: 'https://www.instagram.com/jatobaexpedicoes/',
  instagramDirectUrl: 'https://ig.me/m/jatobaexpedicoes',
  whatsappNumber: '556391310891',
  whatsappDisplay: '(63) 9131-0891',
  whatsappUrl: 'https://wa.me/556391310891',
  category: 'Agência de Turismo Receptivo & Ecoturismo 4x4',
  followers: '11,1 mil',
  postsCount: 89,
  followingCount: '1.265',
  territory: 'Jalapão - TO',
  departureOrigin: 'Palmas - TO (Aeroporto PMW ou Hotéis)',
  tagline: 'Experiências que conectam você à natureza!',
  pillars: [
    'Transporte 4x4 preparado',
    'Alimentação regional completa',
    'Hospedagem selecionada',
    'Atrativos e guias credenciados',
  ],
} as const;

export const EXPEDITIONS: Expedition[] = [
  {
    id: 'jalapao-express-2d',
    slug: 'jalapao-express-2-dias',
    title: 'Jalapão Express',
    subtitle: 'Dois dias de fervedouros, aventura de boia-cross, Cachoeira da Formiga e cultura do Capim Dourado.',
    region: 'jalapao',
    regionLabel: 'Jalapão - TO',
    days: 2,
    nights: 1,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Leve',
    badge: 'Escapada 2 Dias',
    featuredScore: 86,
    image: './images/expedicao-4x4-catedral.jpg',
    imageAlt: 'Grupo em expedição 4x4 diante da Serra da Catedral no Jalapão',
    idealFor: 'Quem quer conhecer fervedouros, curtir a Cachoeira da Formiga e fazer boia-cross em uma viagem de 2 dias',
    mainAttractions: [
      'Serra da Catedral',
      'Fervedouro',
      'Fervedouro Jatobá',
      'Fervedouro Bela Vista',
      'Boia-cross',
      'Cachoeira da Formiga',
      'Artesanato em Capim Dourado',
    ],
    baseCities: ['São Félix do Tocantins'],
    mealsCount: '1 café da manhã, 2 almoços e 1 jantar',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Serra da Catedral → Fervedouros → Boia-cross',
        baseCity: 'São Félix do Tocantins',
        description:
          'Saída de Palmas às 7h30 em veículo 4x4. Contemplação da parte baixa da Serra da Catedral e parada para fotos. Banho em um fervedouro e no Fervedouro Jatobá, com almoço. À tarde, banho no Fervedouro Bela Vista e boia-cross (atividade de lazer e aventura inclusa no pacote). Check-in na pousada, banho noturno de fervedouro e jantar.',
        highlights: ['Saída de Palmas às 7h30', 'Serra da Catedral (parte baixa e fotos)', 'Fervedouro e Fervedouro Jatobá', 'Almoço', 'Fervedouro Bela Vista', 'Boia-cross', 'Check-in na pousada', 'Fervedouro noturno', 'Jantar'],
      },
      {
        day: 2,
        title: 'Cachoeira da Formiga → Capim Dourado → Fervedouro → Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Checkout na pousada e café da manhã. Banho na Cachoeira da Formiga, almoço e visita à loja de artesanato em Capim Dourado. Depois, banho em um fervedouro e saída com destino a Palmas, com chegada prevista para as 18h.',
        highlights: ['Checkout na pousada', 'Café da manhã', 'Cachoeira da Formiga', 'Almoço', 'Loja de artesanato (Capim Dourado)', 'Fervedouro', 'Saída para Palmas; chegada prevista às 18h'],
      },
    ],
  },
  {
    id: 'jalapao-essencial-3d',
    slug: 'jalapao-essencial-3-dias',
    title: 'Jalapão Essencial',
    subtitle: 'Três dias entre a Praia Coração do Jalapão, as Dunas, cachoeiras e fervedouros, com boia-cross incluso.',
    region: 'jalapao',
    regionLabel: 'Jalapão - TO',
    days: 3,
    nights: 2,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Leve',
    badge: 'Ideal para Feriados',
    featuredScore: 90,
    image: './images/mulher-por-do-sol-jalapao.jpeg',
    imageAlt: 'Mulher contempla o pôr do sol no Jalapão do alto de uma formação rochosa',
    idealFor: 'Quem quer conhecer as Dunas, tomar banho em cachoeiras e fervedouros e aproveitar boia-cross em 3 dias',
    mainAttractions: [
      'Cânion Sussuapara',
      'Praia Coração do Jalapão no Rio Novo',
      'Árvore dos Desejos',
      'Serra do Espírito Santo e Saca-Trapo',
      'Dunas do Jalapão',
      'Cachoeira da Formiga',
      'Fervedouro Bela Vista',
      'Fervedouro Jatobá',
      'Boia-cross',
      'Cachoeira (Arara ou Parque Encantado)',
      'Serra da Catedral',
    ],
    baseCities: ['Mateiros', 'São Félix do Tocantins'],
    mealsCount: '2 cafés da manhã, 3 almoços e 2 jantares',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Rio Novo → Serra do Espírito Santo → Dunas',
        baseCity: 'Mateiros',
        description:
          'Saída de Palmas às 7h30. Almoço na Comunidade Quilombola do Rio Novo, banho na Praia Coração do Jalapão e parada para foto na Árvore dos Desejos. Contemplação da parte baixa da Serra do Espírito Santo e do Saca-Trapo, visita às Dunas do Jalapão para contemplação e fotos, jantar e check-in na pousada.',
        highlights: ['Saída de Palmas às 7h30', 'Almoço na Comunidade Quilombola do Rio Novo', 'Praia Coração do Jalapão (banho)', 'Árvore dos Desejos (foto)', 'Serra do Espírito Santo e Saca-Trapo', 'Dunas do Jalapão', 'Jantar e check-in na pousada'],
      },
      {
        day: 2,
        title: 'Cachoeira da Formiga → Fervedouro Bela Vista → Boia-cross',
        baseCity: 'São Félix do Tocantins',
        description:
          'Opcional: nascer do sol no Morro do Jacurutu, não incluso no pacote. Checkout na pousada e café da manhã. Banho na Cachoeira da Formiga, almoço e visita à loja de artesanato em Capim Dourado. Banho no Fervedouro Bela Vista, atividade de boia-cross inclusa, banho noturno no Fervedouro Jatobá, check-in na pousada e jantar.',
        highlights: ['Nascer do sol no Morro do Jacurutu (opcional, não incluso)', 'Checkout e café da manhã', 'Cachoeira da Formiga', 'Almoço', 'Loja de artesanato (Capim Dourado)', 'Fervedouro Bela Vista', 'Boia-cross (incluso)', 'Fervedouro Jatobá (banho noturno)', 'Check-in e jantar'],
      },
      {
        day: 3,
        title: 'Fervedouro → Cachoeira → Serra da Catedral → Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Checkout na pousada e café da manhã. Banho em um fervedouro. Rafting opcional, não incluso no pacote. Banho na Cachoeira (Arara ou Parque Encantado) e contemplação da parte baixa da Serra da Catedral, com parada para fotos. Almoço e saída para Palmas, com chegada prevista às 18h.',
        highlights: ['Checkout e café da manhã', 'Fervedouro (banho)', 'Rafting (opcional, não incluso)', 'Cachoeira (Arara ou Parque Encantado)', 'Serra da Catedral', 'Almoço', 'Saída para Palmas; chegada prevista às 18h'],
      },
    ],
  },
  {
    id: 'jalapao-completo-4d',
    slug: 'jalapao-completo-4-dias',
    title: 'Jalapão Completo Jatobá',
    subtitle: 'Nosso clássico de 4 dias: Pedra Furada, Cânion Sussuapara, Dunas, Formiga e circuito de fervedouros.',
    region: 'jalapao',
    regionLabel: 'Jalapão - TO',
    days: 4,
    nights: 3,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Leve a Moderado',
    badge: 'Mais Procurado',
    featuredScore: 99,
    image: './images/mulher-dunas-jalapao.jpeg',
    imageAlt: 'Mulher sentada nas areias das Dunas do Jalapão com a Serra do Espírito Santo ao fundo',
    idealFor: 'Primeira viagem ao Jalapão com equilíbrio perfeito entre aventura off-road, fervedouros e descanso',
    mainAttractions: [
      'Pedra Furada',
      'Cânion Sussuapara',
      'Cachoeira da Velha & Rio Novo',
      'Dunas do Jalapão',
      'Cachoeira da Formiga',
      'Fervedouro Jatobá & Bela Vista',
    ],
    baseCities: ['Ponte Alta do Tocantins', 'Mateiros', 'São Félix do Tocantins'],
    mealsCount: '3 cafés, 4 almoços e 3 jantares',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Cânion Sussuapara → Pedra Furada',
        baseCity: 'Ponte Alta do Tocantins',
        description:
          'Saída de Palmas às 7h rumo a Ponte Alta. Visita ao Cânion Sussuapara, almoço regional e contemplação do entardecer nos arcos de arenito da Pedra Furada.',
        highlights: ['Embarque em Palmas às 7h', 'Cânion Sussuapara', 'Pôr do sol na Pedra Furada'],
      },
      {
        day: 2,
        title: 'Cachoeira da Velha → Rio Novo → Dunas do Jalapão',
        baseCity: 'Mateiros',
        description:
          'Travessia pela estrada parque com visita à imponente Cachoeira da Velha, banho refrescante na Prainha do Rio Novo e pôr do sol nas Dunas do Jalapão com a Serra do Espírito Santo ao fundo.',
        highlights: ['Cachoeira da Velha', 'Prainha do Rio Novo', 'Dunas do Jalapão'],
      },
      {
        day: 3,
        title: 'Cachoeira da Formiga → Mumbuca → Fervedouros',
        baseCity: 'São Félix do Tocantins',
        description:
          'Dia completo entre as nascentes e águas esmeraldas: Cachoeira da Formiga, artesanato em Capim Dourado na Comunidade Mumbuca, Fervedouro do Ceiça e Fervedouro Jatobá.',
        highlights: ['Cachoeira da Formiga', 'Capim Dourado (Mumbuca)', 'Fervedouro Jatobá'],
      },
      {
        day: 4,
        title: 'Fervedouro Bela Vista → Cachoeira das Araras → Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Manhã no Fervedouro Bela Vista, almoço tradicional na região da Cachoeira das Araras e parada fotográfica na Serra da Catedral antes do desembarque em Palmas.',
        highlights: ['Fervedouro Bela Vista', 'Cachoeira das Araras', 'Mirante Serra da Catedral'],
      },
    ],
  },
  {
    id: 'jalapao-imersao-5d',
    slug: 'jalapao-imersao-5-dias',
    title: 'Jalapão Imersão',
    subtitle: 'Cinco dias de aventura entre lagoas, dunas, cachoeiras e fervedouros do Jalapão.',
    region: 'jalapao',
    regionLabel: 'Jalapão - TO',
    days: 5,
    nights: 4,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Moderado',
    badge: 'Máxima Imersão',
    featuredScore: 93,
    image: './images/jalapao-5-dias.jpeg',
    imageAlt: 'Arte ilustrada com a programação da expedição de cinco dias pelo Jalapão',
    idealFor: 'Viajantes que querem conhecer o Jalapão em uma expedição completa de cinco dias',
    mainAttractions: [
      'Cânion Sussuapara e Pedra Furada',
      'Lagoa do Japonês',
      'Praia Coração do Jalapão no Rio Novo',
      'Árvore dos Desejos',
      'Serra do Espírito Santo e Saca-Trapo',
      'Dunas do Jalapão',
      'Cachoeira da Formiga',
      'Fervedouros Bela Vista, Jatobá, Capão Grande, Por Enquanto e Alecrim',
      'Boia-cross',
      'Rafting opcional',
      'Cachoeiras da Arara e Parque Encantado',
      'Serra da Catedral',
    ],
    baseCities: ['Ponte Alta do Tocantins', 'Mateiros', 'São Félix do Tocantins (2 noites)'],
    mealsCount: '4 cafés da manhã, 5 almoços e 4 jantares',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Cânion Sussuapara → Pedra Furada',
        baseCity: 'Ponte Alta do Tocantins',
        description:
          'Saída de Palmas às 7h30. Contemplação e fotos na Pedra Furada, almoço e banho na Lagoa do Japonês. Check-in na pousada e jantar.',
        highlights: ['Saída de Palmas às 7h30', 'Pedra Furada (contemplação e fotos)', 'Almoço', 'Lagoa do Japonês (banho)', 'Check-in e jantar'],
      },
      {
        day: 2,
        title: 'Cânion Sussuapara → Rio Novo → Serra do Espírito Santo → Dunas',
        baseCity: 'Mateiros',
        description:
          'Contemplação e fotos no Cânion Sussuapara, almoço na Comunidade Quilombola do Rio Novo e banho na Praia Coração do Jalapão. Parada para foto na Árvore dos Desejos, contemplação da parte baixa da Serra do Espírito Santo e do Saca-Trapo, visita às Dunas para contemplação e fotos, jantar e check-in na pousada.',
        highlights: ['Cânion Sussuapara', 'Almoço na Comunidade Quilombola do Rio Novo', 'Praia Coração do Jalapão', 'Árvore dos Desejos', 'Serra do Espírito Santo e Saca-Trapo', 'Dunas do Jalapão', 'Jantar e check-in'],
      },
      {
        day: 3,
        title: 'Cachoeira da Formiga → Capim Dourado → Fervedouros',
        baseCity: 'São Félix do Tocantins (Noite 1)',
        description:
          'Nascer do sol opcional no Morro do Jacurutu, não incluso no pacote. Checkout e café da manhã. Banho na Cachoeira da Formiga e em um fervedouro, almoço e visita à loja de artesanato em Capim Dourado. Banho no Fervedouro Bela Vista e no Fervedouro Jatobá (banho noturno), check-in na pousada e jantar.',
        highlights: ['Morro do Jacurutu (opcional, não incluso)', 'Checkout e café da manhã', 'Cachoeira da Formiga', 'Fervedouro', 'Almoço', 'Artesanato em Capim Dourado', 'Fervedouro Bela Vista', 'Fervedouro Jatobá (banho noturno)', 'Check-in e jantar'],
      },
      {
        day: 4,
        title: 'Fervedouros Capão Grande, Por Enquanto e Alecrim → Boia-cross',
        baseCity: 'São Félix do Tocantins (Noite 2)',
        description:
          'Café da manhã, banho nos fervedouros Capão Grande e Por Enquanto, almoço e banho no Fervedouro Alecrim. Boia-cross (atividade de lazer e aventura inclusa no pacote), retorno para a pousada e jantar.',
        highlights: ['Café da manhã', 'Fervedouro Capão Grande (banho)', 'Fervedouro Por Enquanto (banho)', 'Almoço', 'Fervedouro Alecrim (banho)', 'Boia-cross incluso', 'Retorno à pousada e jantar'],
      },
      {
        day: 5,
        title: 'Rafting opcional → Cachoeira da Arara → Serra da Catedral → Parque Encantado → Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Checkout na pousada e café da manhã. Rafting opcional, não incluso no pacote. Banho na Cachoeira da Arara, contemplação da parte baixa da Serra da Catedral e fotos, visita ao Parque Encantado, almoço e saída com destino a Palmas, com chegada prevista às 18h.',
        highlights: ['Checkout e café da manhã', 'Rafting (opcional, não incluso)', 'Cachoeira da Arara (banho)', 'Serra da Catedral', 'Parque Encantado', 'Almoço', 'Chegada prevista em Palmas às 18h'],
      },
    ],
  },
];

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'fervedouro-jatoba',
    name: 'Fervedouro Jatobá',
    municipality: 'São Félix do Tocantins',
    region: 'Jalapão',
    tag: 'Ressurgência Cristalina',
    image: './images/fervedouro-jatoba-captura.jpg',
    description:
      'Cercado por buritis e vegetação nativa preservada, a pressão da nascente subterrânea impede qualquer pessoa de afundar em uma experiência de gravidade zero.',
    guideTip: 'Acesso controlado por pequenos grupos de cada vez para preservar o silêncio e a transparência absoluta.',
  },
  {
    id: 'dunas-jalapao',
    name: 'Dunas do Jalapão',
    municipality: 'Mateiros',
    region: 'Jalapão',
    tag: 'Pôr do Sol Clássico',
    image: './images/dunas-jalapao-real.jpg',
    description:
      'Bancos de areia dourada originados da erosão da Serra do Espírito Santo, emoldurados por lagoas sazonais, veredas de buritis e o céu imenso do Cerrado.',
    guideTip: 'Nossos guias organizam o deslocamento para chegar na hora dourada com o melhor ângulo da Serra ao fundo.',
  },
  {
    id: 'pedra-furada',
    name: 'Pedra Furada',
    municipality: 'Ponte Alta do Tocantins',
    region: 'Jalapão',
    tag: 'Arcos de Arenito',
    image: './images/pedra-furada.jpg',
    description:
      'Formação rochosa esculpida pelo vento há milhões de anos, formando janelas naturais perfeitas para contemplar o pôr do sol no Cerrado.',
    guideTip: 'Chegamos no fim da tarde para registrar a luz dourada atravessando o arco natural.',
  },
  {
    id: 'serra-catedral',
    name: 'Serra da Catedral & 4x4',
    municipality: 'São Félix do Tocantins',
    region: 'Jalapão',
    tag: 'Ícone da Rota',
    image: './images/expedicao-4x4-catedral.jpg',
    description:
      'Paredão de arenito monumental que lembra uma catedral gótica em pleno sertão tocantinense, parada obrigatória nas rotas entre São Félix e Palmas.',
    guideTip: 'Cenário clássico para a foto oficial do grupo com nosso veículo 4x4 Jatobá Expedições.',
  },
  {
    id: 'cachoeira-formiga',
    name: 'Cachoeira da Formiga',
    municipality: 'Mateiros',
    region: 'Jalapão',
    tag: 'Piscina Esmeralda',
    image: './images/cachoeira-formiga.jpg',
    description:
      'Queda d’água acolhedora com temperatura amena o ano inteiro e fundo de areia calcária branca que revela cada detalhe sob a água.',
    guideTip: 'As quedas formam hidromassagens naturais; excelente parada após a manhã nos fervedouros.',
  },
];

export const SEASON_MONTHS: SeasonMonth[] = [
  {
    month: 'Janeiro',
    short: 'JAN',
    seasonType: 'verde',
    seasonLabel: 'Estação Verde',
    waterClarity: 4,
    waterfallVolume: 5,
    crowdLevel: 'Moderado',
    avgTemp: '29°C',
    summary: 'Cerrado exuberante e verdejante, cachoeiras volumosas e fervedouros sempre cristalinos (nascentes subterrâneas não turvam).',
  },
  {
    month: 'Fevereiro',
    short: 'FEV',
    seasonType: 'verde',
    seasonLabel: 'Estação Verde',
    waterClarity: 4,
    waterfallVolume: 5,
    crowdLevel: 'Baixo',
    avgTemp: '29°C',
    summary: 'Excelente para quem busca exclusividade nos atrativos, clima mais ameno à noite e paisagens floridas.',
  },
  {
    month: 'Março',
    short: 'MAR',
    seasonType: 'verde',
    seasonLabel: 'Final das Chuvas',
    waterClarity: 4,
    waterfallVolume: 5,
    crowdLevel: 'Baixo',
    avgTemp: '30°C',
    summary: 'Lagoas das Dunas cheias formando espelhos d’água incríveis para fotografia e menor fluxo nas trilhas.',
  },
  {
    month: 'Abril',
    short: 'ABR',
    seasonType: 'transicao',
    seasonLabel: 'Transição Dourada',
    waterClarity: 5,
    waterfallVolume: 5,
    crowdLevel: 'Moderado',
    avgTemp: '31°C',
    summary: 'Um dos meses favoritos dos guias locais: vegetação ainda verde, rios limpíssimos e cachoeiras cheias.',
  },
  {
    month: 'Maio',
    short: 'MAI',
    seasonType: 'seca',
    seasonLabel: 'Seca Cristalina',
    waterClarity: 5,
    waterfallVolume: 4,
    crowdLevel: 'Moderado',
    avgTemp: '32°C',
    summary: 'Abertura oficial da temporada seca: céu azul brigadeiro, estradas firmes e transparência máxima no Rio Azuis e Lagoa da Serra.',
  },
  {
    month: 'Junho',
    short: 'JUN',
    seasonType: 'seca',
    seasonLabel: 'Alta Temporada Seca',
    waterClarity: 5,
    waterfallVolume: 4,
    crowdLevel: 'Alto',
    avgTemp: '32°C',
    summary: 'Pôr do sol limpo todos os dias nas Dunas e noites estreladas frescas no sertão tocantinense.',
  },
  {
    month: 'Julho',
    short: 'JUL',
    seasonType: 'seca',
    seasonLabel: 'Alta Temporada Seca',
    waterClarity: 5,
    waterfallVolume: 4,
    crowdLevel: 'Alto',
    avgTemp: '33°C',
    summary: 'Auge das férias: zero chuva, praias fluviais formadas no Rio Novo e visibilidade subaquática perfeita. Reserve com antecedência.',
  },
  {
    month: 'Agosto',
    short: 'AGO',
    seasonType: 'seca',
    seasonLabel: 'Seca & Capim Dourado',
    waterClarity: 5,
    waterfallVolume: 3,
    crowdLevel: 'Alto',
    avgTemp: '35°C',
    summary: 'Campos de capim dourado reluzindo antes da colheita tradicional em setembro e mergulhos revigorantes.',
  },
  {
    month: 'Setembro',
    short: 'SET',
    seasonType: 'seca',
    seasonLabel: 'Colheita do Capim Dourado',
    waterClarity: 5,
    waterfallVolume: 3,
    crowdLevel: 'Moderado',
    avgTemp: '36°C',
    summary: 'Mês cultural da colheita em Mumbuca e Mateiros; calor intenso que torna cada fervedouro e cachoeira ainda mais prazeroso.',
  },
  {
    month: 'Outubro',
    short: 'OUT',
    seasonType: 'transicao',
    seasonLabel: 'Primeiras Chuvas',
    waterClarity: 4,
    waterfallVolume: 4,
    crowdLevel: 'Moderado',
    avgTemp: '33°C',
    summary: 'Pancadas rápidas de fim de tarde renovam o ar do Cerrado enquanto as manhãs seguem ensolaradas.',
  },
  {
    month: 'Novembro',
    short: 'NOV',
    seasonType: 'verde',
    seasonLabel: 'Estação Verde',
    waterClarity: 4,
    waterfallVolume: 4,
    crowdLevel: 'Baixo',
    avgTemp: '31°C',
    summary: 'Ótimo custo-benefício em voos até Palmas, atrativos tranquilos e natureza rejuvenescida.',
  },
  {
    month: 'Dezembro',
    short: 'DEZ',
    seasonType: 'verde',
    seasonLabel: 'Férias & Réveillon',
    waterClarity: 4,
    waterfallVolume: 5,
    crowdLevel: 'Alto',
    avgTemp: '30°C',
    summary: 'Saídas especiais de Natal e Réveillon com grupos animados e ceia regional nas pousadas parceiras.',
  },
];

export const INCLUDED_ITEMS = [
  {
    title: 'Transporte 4x4 Preparado',
    description:
      'Camionetes 4x4 revisadas com ar-condicionado, tração para areia fofa e busca diretamente no seu hotel ou aeroporto em Palmas.',
    iconName: 'Compass',
  },
  {
    title: 'Alimentação Completa',
    description:
      'Café da manhã nas pousadas, almoços fartos de culinária tocantinense nos atrativos, serviço de bordo com água gelada e lanches, mais jantar.',
    iconName: 'Utensils',
  },
  {
    title: 'Hospedagem Selecionada',
    description:
      'Pousadas parceiras criteriosamente avaliadas nas cidades-base com quartos climatizados, banheiro privativo, Wi-Fi e roupa de cama limpa.',
    iconName: 'BedDouble',
  },
  {
    title: 'Atrativos & Guia Credenciado',
    description:
      '100% das taxas de visitação dos atrativos descritos no roteiro já pagas e acompanhamento integral de condutor nativo credenciado.',
    iconName: 'TicketCheck',
  },
] as const;

export const NOT_INCLUDED_ITEMS = [
  'Passagens aéreas até Palmas - TO (PMW)',
  'Hospedagem em Palmas na noite anterior e posterior à expedição (auxiliamos com recomendações)',
  'Bebidas alcoólicas, refrigerantes, sucos engarrafados e sobremesas extras',
  'Passeios opcionais fora do pacote (ex.: Nascer do sol na Serra do Espírito Santo, Rafting no Rio Sono, tirolesa ou aluguel de snorkel)',
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Mariana & Rodrigo S.',
    origin: 'São Paulo, SP',
    expedition: 'Jalapão Completo Jatobá · 4 Dias',
    rating: 5,
    comment:
      'Não precisamos nos preocupar com absolutamente nada desde que pousamos em Palmas. Carro 4x4 impecável, guia que sabia os horários vazios do Fervedouro Jatobá e comida caseira maravilhosa todos os dias!',
  },
  {
    id: 'rev-2',
    author: 'Lucas Albuquerque',
    origin: 'Belo Horizonte, MG',
    expedition: 'Jalapão Completo Jatobá · 4 Dias',
    rating: 5,
    comment:
      'A experiência no Jalapão foi inesquecível. Os fervedouros, as cachoeiras e as Dunas são de outro planeta. Logística nota mil e grupo super alto-astral.',
  },
  {
    id: 'rev-3',
    author: 'Fernanda M. & Grupo',
    origin: 'Curitiba, PR',
    expedition: 'Jalapão Imersão · 5 Dias',
    rating: 5,
    comment:
      'Fechamos uma 4x4 privativa em 4 amigas direto pelo WhatsApp da Jatobá Expedições. Pousadas super confortáveis em São Félix, água gelada o caminho inteiro e fotos dignas de porta-retrato.',
  },
];

export const FAQS: FaqItem[] = [
  {
    category: 'Logística',
    question: 'De onde saem as expedições e qual horário devo comprar meu voo para Palmas (PMW)?',
    answer:
      'Todas as nossas expedições têm saída e retorno em Palmas - TO. Recomendamos chegar em Palmas na véspera (1 dia antes), pois buscamos você no hotel a partir das 07h00 do 1º dia. Para a volta, marque seu voo após as 21h30 do último dia ou no dia seguinte pela manhã.',
  },
  {
    category: 'Pacotes',
    question: 'Viajo sozinho(a)! Posso entrar em um grupo compartilhado da Jatobá Expedições?',
    answer:
      'Com certeza! Grande parte dos nossos viajantes embarca solo nas saídas compartilhadas em veículo 4x4. É uma forma econômica e incrível de fazer amizades já no primeiro dia de estrada.',
  },
  {
    category: 'Pacotes',
    question: 'Quais durações de roteiro vocês operam no Jalapão?',
    answer:
      'No Jalapão operamos roteiros completos de 2, 3, 4 e 5 dias (máximo de 5 dias), com opções para diferentes ritmos e períodos de viagem.',
  },
  {
    category: 'Bagagem',
    question: 'Posso levar mala de rodinhas grande no veículo 4x4?',
    answer:
      'Por conta do bagageiro otimizado dos veículos 4x4 e das estradas de areia, pedimos 1 mochila flexível ou mala de bordo pequena (até 10kg) + 1 mochila de ataque por pessoa. Se tiver uma mala grande para o restante das férias, você pode deixá-la guardada na recepção do seu hotel em Palmas!',
  },
  {
    category: 'Reservas',
    question: 'Há sinal de celular ou internet durante os dias de expedição?',
    answer:
      'Durante os deslocamentos e nos atrativos naturais o sinal costuma oscilar — um convite perfeito para desconectar. À noite, as pousadas selecionadas nas cidades-base contam com Wi-Fi.',
  },
];
