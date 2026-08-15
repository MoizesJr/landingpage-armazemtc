import { Injectable, signal, computed } from '@angular/core';
import { Product, PRODUCTS_DATA } from '../config/products.data';
import { CATEGORIES_DATA, CategoryItem } from '../config/categories.data';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  readonly categories = signal<CategoryItem[]>(CATEGORIES_DATA);
  readonly products = signal<Product[]>(PRODUCTS_DATA);

  readonly activeCategoryFilter = signal<string>('Todos');
  readonly searchQuery = signal<string>('');
  readonly selectedProduct = signal<Product | null>(null);

  readonly filteredProducts = computed(() => {
    const filter = this.activeCategoryFilter();
    const query = this.searchQuery().toLowerCase().trim();

    return this.products().filter(product => {
      const mappedCategoryName = this.mapSlugToCategoryName(filter);
      
      const matchesCategory =
        filter === 'Todos' ||
        filter === 'all' ||
        product.category.toLowerCase() === filter.toLowerCase() ||
        (mappedCategoryName && product.category.toLowerCase() === mappedCategoryName.toLowerCase());

      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.brand && product.brand.toLowerCase().includes(query)) ||
        (product.description && product.description.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  });

  setCategoryFilter(filter: string): void {
    this.activeCategoryFilter.set(filter);
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  openProductDetail(product: Product): void {
    this.selectedProduct.set(product);
  }

  closeProductDetail(): void {
    this.selectedProduct.set(null);
  }

  private mapSlugToCategoryName(slug: string): string {
    switch (slug.toLowerCase()) {
      case 'alvenaria-estrutura':
      case 'alvenaria':
      case 'cimento':
      case 'tijolo':
      case 'laje':
      case 'areia':
      case 'malha':
      case 'malha pop':
        return 'Alvenaria & Estrutura';

      case 'argamassas-rejuntamentos':
      case 'argamassas-gesso':
      case 'argamassas':
      case 'rejunte':
      case 'gesso':
        return 'Argamassas & Gesso';

      case 'eletrica':
      case 'materiais eletricos':
      case 'fio':
      case 'fios':
      case 'cabo':
      case 'cabos':
        return 'Materiais Elétricos';

      case 'ferramentas-medicao':
      case 'ferramentas':
      case 'medicao':
      case 'multimetro':
      case 'broca':
      case 'parafuso':
        return 'Ferramentas & Medição';

      case 'colas-vedantes':
      case 'lubrificantes-vedantes':
      case 'whitelub':
      case 'desengripante':
      case 'silicone':
      case 'colas':
        return 'Lubrificantes & Vedantes';

      case 'hidraulica-jardinagem':
      case 'hidraulica-tubulacoes':
      case 'hidraulica':
      case 'tubos':
      case 'canos':
        return 'Hidráulica & Tubulações';

      case 'utilidades':
      case 'utilidades & outros':
      case 'utilidades-automotivo':
      case 'moto':
      case 'rede':
        return 'Utilidades & Automotivo';

      default:
        return slug;
    }
  }
}
