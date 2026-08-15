export interface ProductCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  productCount: number;
  featured: boolean;
  highlightText?: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  badge?: 'Mais Vendido' | 'Oferta' | 'Destaque' | 'Pronta Entrega';
  description: string;
  specifications?: string[];
  imageUrl: string;
  available: boolean;
  popularSearch: boolean;
}

export interface QuickQuoteRequest {
  customerName?: string;
  selectedCategory?: string;
  productQuery: string;
  notes?: string;
}
