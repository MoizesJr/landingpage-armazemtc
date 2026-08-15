import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatalogService } from '../../../../core/services/catalog.service';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { ProductCardComponent } from '../../../../shared/components/product-card/product-card.component';
import { ProductDetailModalComponent } from '../../../../shared/components/product-detail-modal/product-detail-modal.component';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-featured-products',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SectionTitleComponent,
    ProductCardComponent,
    ProductDetailModalComponent,
    IconComponent
  ],
  template: `
    <section id="produtos" class="products-section">
      <div class="container">
        <app-section-title
          title="Catálogo de Produtos"
          subtitle="Encontre cimento, tijolos, tubos, ferramentas, fios elétricos, rejuntamentos e materiais para sua obra."
          align="center"
        ></app-section-title>

        <!-- Search Bar Header (Exclusively 'Buscar' Placeholder) -->
        <div class="catalog-controls">
          <div class="search-box">
            <app-icon name="search" [size]="18" class="search-icon"></app-icon>
            <input
              type="text"
              class="search-input"
              placeholder="Buscar"
              [ngModel]="searchQuery()"
              (ngModelChange)="onSearchChange($event)"
              aria-label="Buscar produtos no catálogo"
            />
            @if (searchQuery()) {
              <button class="btn-clear-search" (click)="clearSearch()" aria-label="Limpar busca">
                <app-icon name="x" [size]="16"></app-icon>
              </button>
            }
          </div>
        </div>

        <!-- Pill Category Filters (No scrollbar on desktop, 1 line on 1366px+, 2 lines on tablet, hidden scrollbar on mobile) -->
        <div class="filter-pills-wrapper">
          <div class="filter-pills" role="tablist" aria-label="Filtros de produtos">
            @for (filter of filterOptions; track filter) {
              <button
                class="pill-btn"
                [class.active]="activeFilter() === filter"
                (click)="setFilter(filter)"
                role="tab"
                [attr.aria-selected]="activeFilter() === filter"
              >
                {{ filter }}
              </button>
            }
          </div>
        </div>

        <!-- Results Counter & Status -->
        <div class="results-header">
          <span class="results-count">
            Exibindo <strong>{{ products().length }}</strong> {{ products().length === 1 ? 'produto encontrado' : 'produtos encontrados' }}
          </span>
          @if (activeFilter() !== 'Todos' || searchQuery()) {
            <button class="btn-reset-filters" (click)="resetAllFilters()">
              <app-icon name="x" [size]="12"></app-icon>
              Limpar Filtros
            </button>
          }
        </div>

        <!-- Products Grid -->
        @if (products().length > 0) {
          <div class="products-grid">
            @for (product of products(); track product.id) {
              <app-product-card [product]="product"></app-product-card>
            }
          </div>
        } @else {
          <div class="empty-state">
            <app-icon name="search" [size]="42" class="empty-icon"></app-icon>
            <h3>Nenhum produto encontrado</h3>
            <p>Não encontramos itens correspondentes à sua busca "{{ searchQuery() }}". Tente buscar por outros termos ou verifique a disponibilidade conosco.</p>
            <button class="btn-primary" (click)="resetAllFilters()">Ver todos os produtos</button>
          </div>
        }

        <!-- Final CTA Box -->
        <div class="final-cta-box">
          <div class="cta-info">
            <h3 class="cta-heading">Precisa de outro produto para sua obra?</h3>
            <p class="cta-subheading">Trabalhamos com encomenda e verificação de estoque em tempo real. Fale conosco no WhatsApp!</p>
          </div>

          <a
            [href]="waOtherProductLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary btn-cta-other"
            aria-label="Consultar outro produto no WhatsApp"
          >
            <app-icon name="whatsapp" [size]="18"></app-icon>
            <span>Consultar outro produto no WhatsApp</span>
          </a>
        </div>
      </div>

      <!-- Detail Modal -->
      <app-product-detail-modal
        [product]="selectedProduct()"
        (closeModal)="closeModal()"
      ></app-product-detail-modal>
    </section>
  `,
  styles: [`
    .products-section {
      padding: 3rem 0 4rem 0;
      background-color: var(--color-white, #ffffff);
    }

    .catalog-controls {
      display: flex;
      justify-content: center;
      margin-bottom: 1.25rem;
      width: 100%;
    }

    .search-box {
      position: relative;
      width: 100%;
      max-width: 820px;
      display: flex;
      align-items: center;
    }

    .search-icon {
      position: absolute;
      left: 1.1rem;
      color: #94a3b8;
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      padding: 0.8rem 2.8rem 0.8rem 2.85rem;
      font-size: 0.95rem;
      border: 1.5px solid #e2e8f0;
      border-radius: 30px;
      outline: none;
      transition: all 200ms ease;
      background-color: #f8fafc;
      color: #031B36;

      &:focus {
        border-color: var(--color-accent-gold, #FFC400);
        background-color: #ffffff;
        box-shadow: 0 4px 14px rgba(255, 196, 0, 0.12);
      }
    }

    .btn-clear-search {
      position: absolute;
      right: 0.85rem;
      background: none;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      padding: 0.3rem;
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        color: #0f172a;
      }
    }

    .filter-pills-wrapper {
      display: flex;
      justify-content: center;
      margin-bottom: 1.5rem;
      width: 100%;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }
    }

    .filter-pills {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      background-color: var(--color-bg-light, #f8fafc);
      padding: 0.3rem 0.45rem;
      border-radius: var(--radius-full, 9999px);
      border: 1px solid var(--color-border, #e2e8f0);
      max-width: 1200px;
      width: 100%;

      @media (max-width: 1150px) {
        flex-wrap: wrap;
        border-radius: 16px;
        padding: 0.5rem;
      }

      @media (max-width: 640px) {
        flex-wrap: nowrap;
        overflow-x: auto;
        justify-content: flex-start;
        scroll-snap-type: x proximity;
        -webkit-overflow-scrolling: touch;
        border-radius: 30px;
        padding: 0.3rem;
        scrollbar-width: none;
        &::-webkit-scrollbar {
          display: none;
        }
      }
    }

    .pill-btn {
      padding: 0.42rem 0.85rem;
      border-radius: var(--radius-full, 9999px);
      background-color: transparent;
      color: var(--color-text-muted, #64748b);
      font-size: 0.82rem;
      font-weight: 600;
      border: none;
      cursor: pointer;
      white-space: nowrap;
      transition: all 180ms ease;
      scroll-snap-align: start;

      &:hover {
        color: var(--color-primary-dark, #031B36);
        background-color: rgba(3, 27, 54, 0.04);
      }

      &.active {
        background-color: var(--color-primary-dark, #031B36);
        color: #ffffff;
        box-shadow: 0 2px 8px rgba(3, 27, 54, 0.15);
      }
    }

    .results-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
      padding: 0 0.5rem;
    }

    .results-count {
      font-size: 0.875rem;
      color: #64748b;

      strong {
        color: #031B36;
      }
    }

    .btn-reset-filters {
      display: flex;
      align-items: center;
      gap: 0.3rem;
      background: none;
      border: none;
      color: #ef4444;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.15rem;
      margin-bottom: 3.5rem;

      @media (max-width: 480px) {
        grid-template-columns: 1fr;
      }

      @media (min-width: 640px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (min-width: 900px) {
        grid-template-columns: repeat(3, 1fr);
      }

      @media (min-width: 1200px) {
        grid-template-columns: repeat(4, 1fr);
        gap: 1.35rem;
      }
    }

    .empty-state {
      text-align: center;
      padding: 3rem 1.5rem;
      background-color: #f8fafc;
      border-radius: 12px;
      border: 1px dashed #cbd5e1;
      margin-bottom: 3rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;

      .empty-icon {
        color: #94a3b8;
      }

      h3 {
        font-size: 1.15rem;
        font-weight: 700;
        color: #031B36;
      }

      p {
        font-size: 0.9rem;
        color: #64748b;
        max-width: 460px;
        margin-bottom: 0.5rem;
      }
    }

    .final-cta-box {
      background: linear-gradient(135deg, var(--color-bg-light, #f8fafc) 0%, #eef2f6 100%);
      border: 1px solid var(--color-border, #e2e8f0);
      border-radius: var(--radius-md, 12px);
      padding: 1.75rem 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      align-items: center;
      text-align: center;

      @media (min-width: 768px) {
        flex-direction: row;
        justify-content: space-between;
        text-align: left;
      }
    }

    .cta-info {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .cta-heading {
      font-size: 1.25rem;
      font-weight: 800;
      color: var(--color-primary-dark, #031B36);
    }

    .cta-subheading {
      font-size: 0.9rem;
      color: var(--color-text-muted, #64748b);
    }

    .btn-cta-other {
      padding: 0.75rem 1.4rem;
      white-space: nowrap;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background-color: #031B36;
      color: #ffffff;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 700;
      transition: background-color 200ms ease;

      &:hover {
        background-color: #0a294d;
      }
    }
  `]
})
export class FeaturedProductsSectionComponent {
  private catalogService = inject(CatalogService);
  private waService = inject(WhatsappService);

  readonly filterOptions = [
    'Todos',
    'Alvenaria & Estrutura',
    'Materiais Elétricos',
    'Argamassas & Gesso',
    'Hidráulica & Tubulações',
    'Ferramentas & Medição',
    'Lubrificantes & Vedantes'
  ];

  activeFilter = this.catalogService.activeCategoryFilter;
  searchQuery = this.catalogService.searchQuery;
  products = this.catalogService.filteredProducts;
  selectedProduct = this.catalogService.selectedProduct;

  get waOtherProductLink(): string {
    return this.waService.getLink('Olá! Vim pelo site do Armazém TC e gostaria de verificar a disponibilidade de outro produto para minha obra.');
  }

  setFilter(filter: string): void {
    this.catalogService.setCategoryFilter(filter);
  }

  onSearchChange(query: string): void {
    this.catalogService.setSearchQuery(query);
  }

  clearSearch(): void {
    this.catalogService.setSearchQuery('');
  }

  resetAllFilters(): void {
    this.catalogService.setCategoryFilter('Todos');
    this.catalogService.setSearchQuery('');
  }

  closeModal(): void {
    this.catalogService.closeProductDetail();
  }
}
