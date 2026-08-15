export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  alt: string;
  icon?: string;
}

export const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: 'cat-01',
    name: 'Alvenaria & Estrutura',
    slug: 'alvenaria-estrutura',
    image: 'assets/products/prod-cimento-forte-50kg.png',
    alt: 'Linha de cimento 50kg, areia fina/fina de tingir, malha POP 3x2, tijolos baianos 8 furos e isopor EPS para lajes no Armazém TC',
    icon: 'home'
  },
  {
    id: 'cat-02',
    name: 'Materiais Elétricos',
    slug: 'eletrica',
    image: 'assets/products/prod-fios-eletricos-flexiveis-rolos.png',
    alt: 'Linha de fios elétricos flexíveis 1,5mm, 2,5mm e diversos em rolos coloridos, multímetros e pilhas no Armazém TC',
    icon: 'zap'
  },
  {
    id: 'cat-03',
    name: 'Argamassas & Gesso',
    slug: 'argamassas-rejuntamentos',
    image: 'assets/products/prod-gesso-rapido-em-po-ligaforty.png',
    alt: 'Linha de gesso em pó rápido Ligaforty, rejuntamentos flexíveis Mascote e argamassas no Armazém TC',
    icon: 'home'
  },
  {
    id: 'cat-04',
    name: 'Hidráulica & Tubulações',
    slug: 'hidraulica-jardinagem',
    image: 'assets/products/prod-tubo-esgoto-pvc-100mm.png',
    alt: 'Linha de tubos de esgoto 100mm/50mm, canos de PVC soldável 25mm e conexões no Armazém TC',
    icon: 'droplet'
  },
  {
    id: 'cat-05',
    name: 'Ferramentas & Medição',
    slug: 'ferramentas-medicao',
    image: 'assets/products/prod-multimetro-digital-dt830b.png',
    alt: 'Linha de multímetros digitais DT-830B, jogos de brocas para parede/aço/madeira e parafusos no Armazém TC',
    icon: 'wrench'
  },
  {
    id: 'cat-06',
    name: 'Lubrificantes & Vedantes',
    slug: 'colas-vedantes',
    image: 'assets/products/prod-whitelub-desengripante-300ml.png',
    alt: 'Linha de White Lub Super desengripante 300ml, colas de PVC, silicones acéticos e fitas no Armazém TC',
    icon: 'droplet'
  }
];
