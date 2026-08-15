export interface BusinessConfig {
  name: string;
  tagline: string;
  segment: string;
  phone: string;
  phoneFormatted: string;
  whatsappNumber: string;
  whatsappMessage: string;
  instagram: string;
  city: string;
  state: string;
  address: string;
  neighborhood?: string;
  googleMapsUrl?: string;
  openingHours?: {
    weekdays?: string;
    saturday?: string;
    sunday?: string;
  };
  features: string[];
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Armazém TC',
  tagline: 'Ferragens, materiais elétricos e utilidades',
  segment: 'Ferragens, materiais elétricos e utilidades',
  phone: '81983393599',
  phoneFormatted: '(81) 98339-3599',
  whatsappNumber: '5581983393599',
  whatsappMessage: 'Olá! Vim pelo site do Armazém TC e gostaria de consultar um produto.',
  instagram: 'https://www.instagram.com/armazemtc2025/',
  city: 'Recife',
  state: 'PE',
  address: 'Rua Hugo Carneiro, nº 104 - Ibura (Alto da Bela Vista)',
  neighborhood: 'Ibura (Alto da Bela Vista)',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Hugo Carneiro, nº 104 - Ibura (Alto da Bela Vista)'),
  features: [
    'Variedade de produtos',
    'Atendimento rápido pelo WhatsApp',
    'Compra prática e direta'
  ]
};
