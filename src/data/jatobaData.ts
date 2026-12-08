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
  territory: 'Jalapão e Serras Gerais - TO',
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
    subtitle: 'Roteiro compacto de fim de semana com Dunas, Cachoeira da Formiga e Fervedouro Jatobá.',
    region: 'jalapao',
    regionLabel: 'Jalapão - TO',
    days: 2,
    nights: 1,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Leve',
    badge: 'Escapada 2 Dias',
    featuredScore: 86,
    image: './images/pedra-furada.jpg',
    imageAlt: 'Pôr do sol dourado emoldurado pelo arco natural da Pedra Furada no Jalapão',
    idealFor: 'Quem está em Palmas com tempo curto e quer viver os cartões-postais do Jalapão em 2 dias',
    mainAttractions: [
      'Pedra Furada',
      'Cânion Sussuapara',
      'Dunas do Jalapão',
      'Cachoeira da Formiga',
      'Fervedouro Jatobá',
    ],
    baseCities: ['Mateiros'],
    mealsCount: '1 café, 2 almoços e 1 jantar',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Cânion Sussuapara → Pedra Furada → Dunas',
        baseCity: 'Mateiros',
        description:
          'Saída de Palmas às 7h em veículo 4x4. Parada refrescante no Cânion Sussuapara, visita aos arcos da Pedra Furada e pôr do sol nas Dunas do Jalapão antes do pernoite em Mateiros.',
        highlights: ['Cânion Sussuapara', 'Pedra Furada', 'Pôr do sol nas Dunas do Jalapão'],
      },
      {
        day: 2,
        title: 'Cachoeira da Formiga → Fervedouro Jatobá → Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Manhã nas águas esmeraldas da Cachoeira da Formiga e flutuação revigorante no Fervedouro Jatobá, seguindo com almoço regional e retorno confortável para Palmas.',
        highlights: ['Cachoeira da Formiga', 'Fervedouro Jatobá', 'Retorno a Palmas'],
      },
    ],
  },
  {
    id: 'jalapao-essencial-3d',
    slug: 'jalapao-essencial-3-dias',
    title: 'Jalapão Essencial',
    subtitle: 'Três dias intensos entre Mateiros e São Félix com fervedouros, dunas e cachoeiras cristalinas.',
    region: 'jalapao',
    regionLabel: 'Jalapão - TO',
    days: 3,
    nights: 2,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Leve',
    badge: 'Ideal para Feriados',
    featuredScore: 90,
    image: './images/expedicao-4x4-catedral.jpg',
    imageAlt: 'Veículo 4x4 da Jatobá Expedições com viajantes diante da Serra da Catedral no Jalapão',
    idealFor: 'Feriados prolongados e viagens rápidas focadas nos atrativos principais do Jalapão',
    mainAttractions: [
      'Cânion Sussuapara',
      'Prainha do Rio Novo',
      'Dunas do Jalapão',
      'Cachoeira da Formiga',
      'Fervedouro Jatobá',
      'Fervedouro Bela Vista',
    ],
    baseCities: ['Mateiros', 'São Félix do Tocantins'],
    mealsCount: '2 cafés, 3 almoços e 2 jantares',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Cânion Sussuapara → Rio Novo → Dunas',
        baseCity: 'Mateiros',
        description:
          'Saída de Palmas às 7h em 4x4 preparado. Parada nas quedas do Cânion Sussuapara, banho na Prainha do Rio Novo e pôr do sol nas areias douradas das Dunas do Jalapão com pernoite em Mateiros.',
        highlights: ['Cânion Sussuapara', 'Prainha do Rio Novo', 'Dunas do Jalapão'],
      },
      {
        day: 2,
        title: 'Cachoeira da Formiga → Mumbuca → Fervedouro Jatobá',
        baseCity: 'São Félix do Tocantins',
        description:
          'Mergulho na piscina verde-esmeralda da Cachoeira da Formiga, visita ao artesanato em Capim Dourado na Comunidade Mumbuca e flutuação no Fervedouro Ceiça e no Fervedouro Jatobá.',
        highlights: ['Cachoeira da Formiga', 'Comunidade Mumbuca', 'Fervedouro Jatobá'],
      },
      {
        day: 3,
        title: 'Fervedouro Bela Vista → Serra da Catedral → Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Manhã de flutuação no amplo Fervedouro Bela Vista, banho na Cachoeira das Araras e parada fotográfica na Serra da Catedral antes do retorno a Palmas.',
        highlights: ['Fervedouro Bela Vista', 'Cachoeira das Araras', 'Serra da Catedral'],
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
    image: './images/dunas-jalapao-real.jpg',
    imageAlt: 'Viajante nas Dunas do Jalapão com a Serra do Espírito Santo ao fundo',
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
    id: 'serras-gerais-4d',
    slug: 'serras-gerais-4-dias',
    title: 'Serras Gerais',
    subtitle: 'Roteiro oficial de 4 dias: Natividade, Dianópolis, Prainhas do Pequizeiro e Puçá, Cachoeira da Sombra, Rio Azuis e Lagoas.',
    region: 'serras-gerais',
    regionLabel: 'Serras Gerais - TO',
    days: 4,
    nights: 3,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Leve a Moderado',
    badge: 'Roteiro Exclusivo',
    featuredScore: 97,
    image: './images/rio-azuis.jpg',
    imageAlt: 'Águas cristalinas em tom azul intenso do Rio Azuis nas Serras Gerais do Tocantins',
    idealFor: 'Quem busca história colonial, rios azul-turquesa, lagoas cristalinas e cenários preservados',
    mainAttractions: [
      'Ruínas N. Sra. do Rosário dos Pretos & Ourives',
      'Prainha do Pequizeiro & Puçá',
      'Cachoeira da Sombra',
      'Rio Azuis',
      'Lagoa Bonita',
      'Lagoa da Serra',
    ],
    baseCities: ['Dianópolis', 'Aurora do Tocantins'],
    mealsCount: '3 cafés, 4 almoços e 3 jantares',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Vivência Histórica & Ourives → Dianópolis',
        baseCity: 'Dianópolis',
        description:
          'Saída de Palmas às 7h. Vivência cultural nas Ruínas da Igreja Nossa Senhora do Rosário dos Pretos e Loja do Amor Perfeito, parada para almoço e visita ao ofício tradicional de ourives (manipulação de ouro), com pernoite em Dianópolis.',
        highlights: [
          'Saída de Palmas às 7h',
          'Ruínas N. Sra. do Rosário dos Pretos & Loja Amor Perfeito',
          'Ourives (manipulação de ouro)',
        ],
      },
      {
        day: 2,
        title: 'Dianópolis → Prainhas & Cachoeira da Sombra → Aurora',
        baseCity: 'Aurora do Tocantins',
        description:
          'Saída de Dianópolis às 8h para curtir as águas claras da Prainha do Pequizeiro e da Prainha do Puçá. Parada para almoço, visita à Cachoeira da Sombra e pernoite em Aurora do Tocantins.',
        highlights: ['Prainha do Pequizeiro', 'Prainha do Puçá', 'Cachoeira da Sombra'],
      },
      {
        day: 3,
        title: 'Aurora → Rio Azuis → Lagoa Bonita → Dianópolis',
        baseCity: 'Dianópolis',
        description:
          'Saída de Aurora às 8h para conhecer o impressionante Rio Azuis (menor rio do Brasil e da América Latina), parada para almoço e tarde na Lagoa Bonita com retorno para pernoite em Dianópolis.',
        highlights: ['Rio Azuis', 'Parada para almoço regional', 'Lagoa Bonita'],
      },
      {
        day: 4,
        title: 'Dianópolis → Lagoa da Serra → Retorno a Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Saída de Dianópolis às 8h rumo à encantadora Lagoa da Serra cercada pelas serras tocantinenses, parada para almoço e retorno confortável a Palmas.',
        highlights: ['Lagoa da Serra', 'Almoço de despedida', 'Retorno a Palmas'],
      },
    ],
  },
  {
    id: 'jalapao-imersao-5d',
    slug: 'jalapao-imersao-5-dias',
    title: 'Jalapão Imersão',
    subtitle: 'Cinco dias com 2 noites em São Félix do Tocantins para explorar os fervedouros e águas com total calma.',
    region: 'jalapao',
    regionLabel: 'Jalapão - TO',
    days: 5,
    nights: 4,
    departureCity: 'Palmas - TO',
    modalities: ['compartilhado', 'privativo'],
    difficulty: 'Moderado',
    badge: 'Máxima Imersão',
    featuredScore: 93,
    image: './images/serra-espirito-santo.jpg',
    imageAlt: 'Mirante da Serra do Espírito Santo com vista panorâmica do Cerrado no Jalapão',
    idealFor: 'Viajantes que querem explorar mais fervedouros em São Félix do Tocantins e viver cada parada sem pressa',
    mainAttractions: [
      'Pedra Furada & Sussuapara',
      'Cachoeira da Velha & Rio Novo',
      'Dunas do Jalapão',
      'Fervedouro Jatobá & Macaúbas',
      'Cachoeira da Formiga & Araras',
      'Encontro das Águas & Catedral',
    ],
    baseCities: ['Ponte Alta do Tocantins', 'Mateiros', 'São Félix do Tocantins (2 noites)'],
    mealsCount: '4 cafés, 5 almoços e 4 jantares',
    itinerary: [
      {
        day: 1,
        title: 'Palmas → Cânion Sussuapara → Pedra Furada',
        baseCity: 'Ponte Alta do Tocantins',
        description:
          'Saída de Palmas às 7h rumo a Ponte Alta. Visita ao Cânion Sussuapara, almoço regional e fim de tarde contemplativo na Pedra Furada.',
        highlights: ['Saída de Palmas às 7h', 'Cânion Sussuapara', 'Pedra Furada'],
      },
      {
        day: 2,
        title: 'Cachoeira da Velha → Rio Novo → Dunas do Jalapão',
        baseCity: 'Mateiros',
        description:
          'Contemplação da Cachoeira da Velha, banho na Prainha do Rio Novo e entardecer dourado nas Dunas do Jalapão. (Nascer do sol na Serra do Espírito Santo disponível como opcional.)',
        highlights: ['Cachoeira da Velha', 'Prainha do Rio Novo', 'Dunas do Jalapão'],
      },
      {
        day: 3,
        title: 'Cachoeira da Formiga → Mumbuca → Fervedouro Jatobá',
        baseCity: 'São Félix do Tocantins (Noite 1)',
        description:
          'Banho na Cachoeira da Formiga, vivência de Capim Dourado em Mumbuca e início das 2 noites em São Félix do Tocantins com flutuação no Fervedouro Jatobá e Fervedouro Buritizinho.',
        highlights: ['Cachoeira da Formiga', 'Fervedouro Jatobá', '1ª noite em São Félix'],
      },
      {
        day: 4,
        title: 'Fervedouro Bela Vista → Macaúbas → Encontro das Águas',
        baseCity: 'São Félix do Tocantins (Noite 2)',
        description:
          'Dia inteiro dedicado às nascentes de São Félix: Fervedouro Bela Vista, Fervedouro Macaúbas, Encontro das Águas dos rios Soninho e Formiga e descanso na pousada.',
        highlights: ['Fervedouro Bela Vista', 'Fervedouro Macaúbas', 'Encontro das Águas'],
      },
      {
        day: 5,
        title: 'Cachoeira das Araras → Serra da Catedral → Palmas',
        baseCity: 'Palmas - TO',
        description:
          'Manhã com banho na Cachoeira das Araras, parada panorâmica na Serra da Catedral e retorno tranquilo até Palmas.',
        highlights: ['Cachoeira das Araras', 'Serra da Catedral', 'Retorno a Palmas'],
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
    image: './images/fervedouro-jatoba.jpg',
    description:
      'Cercado por buritis e vegetação nativa preservada, a pressão da nascente subterrânea impede qualquer pessoa de afundar em uma experiência de gravidade zero.',
    guideTip: 'Acesso controlado por pequenos grupos de cada vez para preservar o silêncio e a transparência absoluta.',
  },
  {
    id: 'rio-azuis',
    name: 'Rio Azuis',
    municipality: 'Aurora do Tocantins',
    region: 'Serras Gerais',
    tag: 'Menor Rio da América Latina',
    image: './images/rio-azuis.jpg',
    description:
      'Brotando diretamente das rochas calcárias com um tom azul-neon hipnotizante, percorre apenas 147 metros antes de desaguar no Rio Sobrado.',
    guideTip: 'Não é permitido entrar com protetor solar ou repelente químico; visitamos logo cedo com incidência solar perfeita.',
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
    expedition: 'Serras Gerais · 4 Dias',
    rating: 5,
    comment:
      'Já conhecia o Jalapão e voltei com a Jatobá Expedições para fazer Serras Gerais. O Rio Azuis, as prainhas e a Lagoa da Serra são de outro planeta. Logística nota mil e grupo super alto-astral.',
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
    question: 'Quais durações de roteiro vocês operam no Jalapão e nas Serras Gerais?',
    answer:
      'No Jalapão operamos roteiros completos de 2, 3, 4 e 5 dias (máximo de 5 dias). Para as Serras Gerais operamos o roteiro exclusivo de 4 dias passando por vivências históricas, prainhas, Cachoeira da Sombra, Rio Azuis, Lagoa Bonita e Lagoa da Serra.',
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
