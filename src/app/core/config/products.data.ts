export interface Product {
  id: number;
  name: string;
  category: string;
  subcategory?: string;
  brand?: string;
  badge?: string;
  description?: string;
  specs?: string[];
  applications?: string;
  priceEstimate?: string;
  image: string;
  alt: string;
  featured: boolean;
}

export const PRODUCTS_DATA: Product[] = [
  // --- LOTE 6 ---
  {
    id: 1,
    name: 'Areia Fina Lavada / Areia de Tingir para Emboço e Acabamento (Metro ou Saco)',
    category: 'Alvenaria & Estrutura',
    brand: 'Armazém TC Extra',
    badge: 'Pura & Peneirada',
    description: 'Areia fina lavada de alta pureza e livre de impurezas orgânicas. Granulometria uniforme perfeita para preparo de argamassas finas de reboco, emboço interno/externo e trabalhos de assentamento fino.',
    specs: [
      'Tipo: Areia Fina Lavada / Areia de Tingir',
      'Granulometria: Grãos finos selecionados e peneirados',
      'Composição: Isenta de barro, matéria orgânica ou sal',
      'Venda: Por metro cúbico (m³) ou ensacada de fábrica'
    ],
    applications: 'Elaboração de argamassa de reboco, acabamento de paredes, assentamento de blocos de vidro e misturas finas.',
    image: 'assets/products/prod-areia-fina-lavada.png',
    alt: 'Areia fina lavada areia de tingir para emboço e acabamento',
    featured: true
  },
  {
    id: 2,
    name: 'Tela / Malha POP 3x2m de Aço Soldada para Concreto e Laje',
    category: 'Alvenaria & Estrutura',
    brand: 'Gerdau / ArcelorMittal',
    badge: 'Estrutura de Aço NBR',
    description: 'Painel de malha POP eletrosoldado em aço de alta resistência para armação de lajes, pisos de concreto, calçadas e contrapisos. Evita trincas e fissuras na concretagem.',
    specs: [
      'Dimensões da Tela: 3,00 metros (comprimento) x 2,00 metros (largura)',
      'Malha: Quadros soldados eletricamente uniformes',
      'Material: Aço CA-60 de alta maleabilidade e resistência à tração',
      'Utilização: Armadura soldada pronta para aplicação direta'
    ],
    applications: 'Armação de lajes de piso, lajes treliçadas, contrapisos residenciais, calçadas e quadras de concreto.',
    image: 'assets/products/prod-malha-pop-3x2-aco.png',
    alt: 'Tela malha pop 3x2m de aço soldada para concreto e laje',
    featured: true
  },
  {
    id: 3,
    name: 'Fios e Cabos Elétricos Flexíveis 1,5mm², 2,5mm² e Diversos (Rolos Coloridos)',
    category: 'Materiais Elétricos',
    brand: 'Conflex / Corfio / Sil',
    badge: 'Cobre 100% Normatizado',
    description: 'Fios elétricos flexíveis unipolares 750V em rolos de 100 metros nas bitolas de 1,5mm², 2,5mm², 4,0mm² e 6,0mm². Isolamento em PVC antichama com condutor puro em cobre.',
    specs: [
      'Bitolas Disponíveis: 1,5mm² (Iluminação) | 2,5mm² (Tomadas) | 4,0mm² e 6,0mm² (Chuveiros/Geral)',
      'Tensão de Isolamento: 750V Antichama NBR NM 247-3',
      'Cores Disponíveis: Azul (Neutro), Verde (Terra), Vermelho, Preto e Branco (Fase/Retorno)',
      'Condutor: 100% Cobre eletrolítico flexível classe 5'
    ],
    applications: 'Instalações elétricas prediais residenciais e comerciais em conduítes e calhas.',
    image: 'assets/products/prod-fios-eletricos-flexiveis-rolos.png',
    alt: 'Fios e cabos elétricos flexíveis 1,5mm 2,5mm e diversos em rolos coloridos',
    featured: true
  },
  {
    id: 4,
    name: 'Saco de Gesso Rápido em Pó Ligaforty 1kg / 40kg para Reparos e Molduras',
    category: 'Argamassas & Gesso',
    brand: 'Ligaforty',
    badge: 'Secagem Rápida',
    description: 'Gesso em pó de pga rápida Ligaforty de alta alvura e fino acabamento. Pega uniforme de fácil preparação para pequenos reparos em paredes, tetos, chumbamento e artesanato.',
    specs: [
      'Embalagem: Saco de 1kg (Reparos) ou 40kg (Obras)',
      'Propriedades: Secagem rápida, fácil aplicação e alta resistência',
      'Tempo de Pega: Rápido (entre 8 a 15 minutos)',
      'Acabamento: Superfície lisa e de cor branca pura'
    ],
    applications: 'Reparo de trincas e furos em paredes de gesso/alvenaria, chumbamento de caixas elétricas, molduras e artesanato.',
    image: 'assets/products/prod-gesso-rapido-em-po-ligaforty.png',
    alt: 'Saco de gesso rápido em pó Ligaforty 1kg 40kg para reparos e molduras',
    featured: true
  },

  // --- LOTE 5 ---
  {
    id: 5,
    name: 'Rede Elástica para Moto Bagageiro Aranha com 6 Ganchos Reforçados',
    category: 'Utilidades & Automotivo',
    brand: 'Ecoline Moto / Tramontina',
    badge: 'Acessório Automotivo',
    description: 'Rede elástica aranha de alta tensão para fixação segura de capacetes, bagagens, caixas e cargas no garupa ou bagageiro de motocicletas.',
    specs: [
      'Material: Fios de borracha látex revestidos em poliamida',
      'Ganchos: 6 ganchos de polímero anti-risco'
    ],
    applications: 'Transporte seguro de capacetes extras e bagagens em motos.',
    image: 'assets/products/prod-rede-elastica-moto.png',
    alt: 'Rede elástica para moto bagageiro aranha com 6 ganchos reforçados',
    featured: true
  },
  {
    id: 6,
    name: 'Multímetro Digital Portátil DT-830B Amarelo com Pontas de Prova',
    category: 'Ferramentas & Medição',
    brand: 'Ecoline Tester',
    badge: 'Precisão Elétrica',
    description: 'Multímetro digital portátil compacto com tela LCD de 3 ½ dígitos. Mede tensão contínua (DCV), alternada (ACV), corrente e resistência.',
    specs: [
      'Visor: LCD Digital',
      'Acessórios: Par de pontas de prova inclusas'
    ],
    applications: 'Testes elétricos residenciais, eletrônica e teste de tomadas.',
    image: 'assets/products/prod-multimetro-digital-dt830b.png',
    alt: 'Multímetro digital portátil DT-830B amarelo com pontas de prova',
    featured: true
  },
  {
    id: 7,
    name: 'Desengripante Spray White Lub Super Orbi Química 300ml / 180g',
    category: 'Lubrificantes & Vedantes',
    brand: 'Orbi Química / White Lub',
    badge: '70 Anos de Tradição',
    description: 'Óleo lubrificante desengripante de alta penetração White Lub Super.',
    specs: [
      'Volume: Aerossol 300ml / 180g',
      'Ação: Antioxidante, lubrificante e desengripante'
    ],
    applications: 'Manutenção de dobradiças, fechaduras e parafusos engripados.',
    image: 'assets/products/prod-whitelub-desengripante-300ml.png',
    alt: 'Desengripante spray White Lub Super Orbi Química 300ml 180g',
    featured: true
  },
  {
    id: 8,
    name: 'Jogo de Brocas Helicoidais Variadas para Parede, Ferro e Madeira',
    category: 'Ferramentas & Medição',
    brand: 'Starrett / Tramontina',
    badge: 'Kit Completo Furação',
    description: 'Conjunto completo de brocas helicoidais com ponta de Vídia para concreto, HSS para metais e três pontas para madeira.',
    specs: [
      'Bitolas: 3mm a 10mm'
    ],
    applications: 'Perfuração de concreto, tijolos, chapas metálicas e madeira.',
    image: 'assets/products/prod-jogo-brocas-parede-ferro-madeira.png',
    alt: 'Jogo de brocas helicoidais variadas para parede ferro e madeira',
    featured: true
  },
  {
    id: 9,
    name: 'Kit de Parafusos Chipboard Cabeça Chata Bicromatizados (Variados 3.0mm)',
    category: 'Ferramentas & Medição',
    brand: 'Ciser / Tramontina',
    badge: 'Variedade de Tamanhos',
    description: 'Sortimento de parafusos chipboard cabeça chata com fenda Phillips em comprimentos de 10mm até 30mm.',
    specs: [
      'Diâmetro: 3,0mm',
      'Tratamento: Bicromatizado amarelo'
    ],
    applications: 'Fixação de dobradiças, gavetas e móveis de MDF.',
    image: 'assets/products/prod-parafusos-chipboard-variados.png',
    alt: 'Kit de parafusos chipboard cabeça chata bicromatizados variados 3.0mm',
    featured: true
  },

  // --- LOTE 4 ---
  {
    id: 10,
    name: 'Cimento Portland Composto CP II Z 32 RS 50kg Forte',
    category: 'Alvenaria & Estrutura',
    brand: 'Cimento Forte',
    badge: 'Multiuso + Praticidade',
    description: 'Cimento Portland composto CP II Z 32 RS de alta resistência inicial e durabilidade.',
    specs: [
      'Embalagem: Saco de 50kg'
    ],
    applications: 'Fundações, alvenaria, lajes e chapisco.',
    image: 'assets/products/prod-cimento-forte-50kg.png',
    alt: 'Saco de Cimento Portland Composto CP II Z 32 RS 50kg Forte',
    featured: true
  },
  {
    id: 11,
    name: 'Tijolo Baiano Cerâmico 8 Furos 9x19x19cm para Alvenaria',
    category: 'Alvenaria & Estrutura',
    brand: 'Cerâmica Regional PE',
    badge: 'Alvenaria de Vedação',
    description: 'Tijolo cerâmico baiano com 8 furos ranhurado para máxima aderência de argamassa.',
    specs: [
      'Dimensões: 9x19x19cm'
    ],
    applications: 'Construção de paredes de vedação e divisórias.',
    image: 'assets/products/prod-tijolo-baiano-8furos.png',
    alt: 'Tijolo baiano cerâmico 8 furos 9x19x19cm para alvenaria',
    featured: true
  },
  {
    id: 12,
    name: 'Placa de EPS Isopor para Laje Treliçada H8/H12 (Preenchimento)',
    category: 'Alvenaria & Estrutura',
    brand: 'Isoplack EPS',
    badge: 'Isolamento Térmico & Leveza',
    description: 'Placa recortada em poliestireno expandido (EPS/Isopor) para preenchimento de lajes treliçadas.',
    specs: [
      'Formato: Encaixe para lajes H8 / H12'
    ],
    applications: 'Execução de lajes pré-moldadas treliçadas.',
    image: 'assets/products/prod-isopor-para-laje-eps.png',
    alt: 'Placa de EPS isopor para laje treliçada preenchimento',
    featured: true
  },
  {
    id: 13,
    name: 'Tubo de PVC para Esgoto Série Normal 100mm ou 50mm (Barra 6m)',
    category: 'Hidráulica & Tubulações',
    brand: 'Tigre / Amanco',
    badge: 'Rede de Esgoto NBR',
    description: 'Tubo rígido em PVC branco para escoamento de efluentes esgoto e águas pluviais.',
    specs: [
      'Bitolas: 100mm (4") e 50mm (2")'
    ],
    applications: 'Sistemas de esgoto sanitário residencial.',
    image: 'assets/products/prod-tubo-esgoto-pvc-100mm.png',
    alt: 'Tubo de PVC para esgoto série normal 100mm ou 50mm barra 6 metros',
    featured: true
  },
  {
    id: 14,
    name: 'Tubo de PVC Soldável para Água Fria 25mm (3/4") ou 20mm (Barra 6m)',
    category: 'Hidráulica & Tubulações',
    brand: 'Tigre / Amanco',
    badge: 'Água Fria PN 75',
    description: 'Cano de PVC rígido marrom soldável para condução de água fria potável.',
    specs: [
      'Bitolas: 25mm (3/4") e 20mm (1/2")'
    ],
    applications: 'Rede de distribuição de água fria potável.',
    image: 'assets/products/prod-cano-pvc-soldavel-25mm.png',
    alt: 'Tubo de PVC soldável para água fria 25mm 3/4 polegada barra 6 metros marrom',
    featured: true
  },

  // --- LOTE 3 ---
  {
    id: 15,
    name: 'Caixa de Baterias / Pilhas Palito AAA 1.5V Kapbom KA-7AAA (60 Unidades)',
    category: 'Materiais Elétricos',
    brand: 'KAPBOM',
    badge: 'Atacado (60 Unidades)',
    description: 'Caixa de baterias palito AAA 1.5V Kapbom Hi-Power.',
    specs: [
      'Tamanho: AAA 1.5V'
    ],
    applications: 'Controles remotos e brinquedos.',
    image: 'assets/products/prod-pilhas-kapbom-aaa-60pcs.jpg',
    alt: 'Caixa de baterias pilhas palito AAA 1.5V Kapbom KA-7AAA 60 unidades',
    featured: true
  },
  {
    id: 16,
    name: 'Torneira Gourmet de Cozinha Flexível Preta 1/4 de Volta Green Faucet',
    category: 'Hidráulica & Tubulações',
    brand: 'Green Faucet',
    badge: 'Gourmet Flexível 360°',
    description: 'Torneira gourmet para pia de cozinha com bica flexível articulada 360°.',
    specs: [
      'Material: Liga metálica cromada + Silicone preto'
    ],
    applications: 'Pias gourmet de cozinha.',
    image: 'assets/products/prod-torneira-abs-greenfaucet.jpg',
    alt: 'Torneira gourmet de cozinha flexível preta 1/4 de volta Green Faucet',
    featured: true
  },
  {
    id: 17,
    name: 'Rejuntamento Colorido Flexível 1kg Mascote para Cerâmicas e Fachadas',
    category: 'Argamassas & Gesso',
    brand: 'Mascote',
    badge: 'Resistente a Fachadas',
    description: 'Rejunte flexível impermeabilizante Mascote para revestimentos cerâmicos.',
    specs: [
      'Embalagem: Saco de 1kg'
    ],
    applications: 'Acabamento e vedação de superfícies cerâmicas.',
    image: 'assets/products/prod-rejunte-mascote-facadas.jpg',
    alt: 'Rejuntamento colorido flexível 1kg Mascote para cerâmicas e fachadas',
    featured: true
  },

  // --- LOTE 2 ---
  {
    id: 18,
    name: 'Chave Teste de Voltagem e Tensão Transparente 100V-500V',
    category: 'Materiais Elétricos',
    brand: 'Ecoline / Tramontina',
    badge: 'Segurança Elétrica',
    description: 'Chave teste de busca-pólo de tensão em corpo acrílico transparente.',
    specs: [
      'Faixa: 100V a 500V AC'
    ],
    applications: 'Teste rápido de fase em tomadas.',
    image: 'assets/products/prod-chave-teste-voltagem.jpg',
    alt: 'Chave teste de voltagem e tensão transparente 100V-500V',
    featured: true
  },
  {
    id: 19,
    name: 'Soquete Mini de Porcelana com Fiação para Lâmpada GU10 interNEED',
    category: 'Materiais Elétricos',
    brand: 'interNEED',
    badge: '1 Ano de Garantia',
    description: 'Soquete conector de lâmpada em porcelana técnica com fiação isolada de silicone.',
    specs: [
      'Base: Porcelana refratária'
    ],
    applications: 'Instalação de lâmpadas dicroicas em sancas.',
    image: 'assets/products/prod-soquete-porcelana-interneed.jpg',
    alt: 'Soquete mini de porcelana com fiação para lâmpada GU10 interNEED',
    featured: true
  },

  // --- LOTE 1 ---
  {
    id: 20,
    name: 'Rejuntamento Colorido Flexível Tipo II 1kg Mascote',
    category: 'Argamassas & Gesso',
    brand: 'Mascote',
    badge: 'Impermeável',
    description: 'Rejunte colorido flexível Tipo II de alta aderência.',
    specs: [
      'Embalagem: Saco de 1kg'
    ],
    applications: 'Ideal para rejuntar azulejos e cerâmicas.',
    image: 'assets/products/prod-rejunte-mascote-1kg.jpg',
    alt: 'Rejuntamento Colorido Flexível Tipo II 1kg Mascote',
    featured: true
  },
  {
    id: 21,
    name: 'Adesivo Plástico Polytubes para Tubos de PVC Rígido 75g',
    category: 'Lubrificantes & Vedantes',
    brand: 'Polytubes',
    badge: 'Secagem Rápida',
    description: 'Adesivo plástico em bisnaga para soldagem a frio de PVC.',
    specs: [
      'Embalagem: Bisnaga de 75g'
    ],
    applications: 'Essencial para tubulações de água fria e esgoto.',
    image: 'assets/products/prod-adesivo-polytubes-pvc.jpg',
    alt: 'Bisnaga de adesivo plástico Polytubes para tubos de PVC rígido',
    featured: true
  },
  {
    id: 22,
    name: 'Esguicho de Alta Pressão Metálico Car Wash com Trava Water Stop',
    category: 'Hidráulica & Tubulações',
    brand: 'Upgrade',
    badge: 'Alta Pressão',
    description: 'Pistola ejetora de água reforçada com bocal de latão ajustável.',
    specs: [
      'Material: Liga metálica e latão'
    ],
    applications: 'Lavagem automotiva e limpeza pesada.',
    image: 'assets/products/prod-pistola-esguicho-alta-pressao.jpg',
    alt: 'Pistola esguicho de alta pressão metálica para mangueira de jardim',
    featured: true
  },
  {
    id: 23,
    name: 'Espátula Multifuncional 3 em 1 Bomvink Raspador de Silicone e Rejunte',
    category: 'Ferramentas & Medição',
    brand: 'Bomvink',
    badge: 'Profissional 3 em 1',
    description: 'Ferramenta multifuncional 3 em 1 para remoção limpa de silicone.',
    specs: [
      'Funções: Raspador + Removedor + Alisador'
    ],
    applications: 'Remoção e aplicação de silicone.',
    image: 'assets/products/prod-espatula-bomvink-silicone.jpg',
    alt: 'Espátula multifuncional 3 em 1 Bomvink para silicone e rejunte',
    featured: true
  },
  {
    id: 24,
    name: 'Trena de Bolso 3m x 10\' Starrett TS12-3ME Graduação Dupla',
    category: 'Ferramentas & Medição',
    brand: 'Starrett',
    badge: 'Alta Precisão',
    description: 'Trena manual de bolso compacta de 3 metros da marca Starrett.',
    specs: [
      'Comprimento: 3m / 10\''
    ],
    applications: 'Medição precisa para obras.',
    image: 'assets/products/prod-trena-starrett-3m.jpg',
    alt: 'Trena manual de bolso 3 metros Starrett TS12-3ME amarela',
    featured: true
  }
];
