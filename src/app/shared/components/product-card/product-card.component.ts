import { Component, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/config/products.data';
import { CatalogService } from '../../../core/services/catalog.service';
import { WhatsappService } from '../../../core/services/whatsapp.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="product-card" (click)="openDetails()">
      <!-- Standardized Image Box with Badges -->
      <div class="product-image-box">
        @if (product().badge) {
          <span class="badge-pill highlight">{{ product().badge }}</span>
        }
        @if (product().brand) {
          <span class="badge-pill brand">{{ product().brand }}</span>
        }

        <img
          [src]="product().image"
          [alt]="product().alt"
          class="product-img"
          loading="lazy"
          width="240"
          height="160"
        />
        
        <div class="quick-view-overlay">
          <span class="quick-view-text">
            <app-icon name="eye" [size]="14"></app-icon>
            Ver Detalhes
          </span>
        </div>
      </div>

      <!-- Content Box -->
      <div class="product-content">
        <div>
          <span class="product-category-tag">{{ product().category }}</span>
          <h3 class="product-title" [title]="product().name">{{ product().name }}</h3>
        </div>

        <div class="product-card-footer" (click)="$event.stopPropagation()">
          <button
            type="button"
            class="btn-details"
            (click)="openDetails()"
            [attr.aria-label]="'Ver detalhes de ' + product().name"
          >
            <app-icon name="eye" [size]="15"></app-icon>
            <span>Detalhes</span>
          </button>

          <a
            [href]="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-consultar"
            [attr.aria-label]="'Consultar ' + product().name + ' no WhatsApp'"
          >
            <app-icon name="whatsapp" [size]="16"></app-icon>
            <span>Cotar</span>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      height: 100%;
    }

    .product-card {
      background-color: var(--color-white, #ffffff);
      border: 1px solid var(--color-border, #e2e8f0);
      border-radius: var(--radius-md, 12px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      transition: transform 250ms ease, border-color 250ms ease, box-shadow 250ms ease;
      cursor: pointer;
      position: relative;

      &:hover {
        transform: translateY(-4px);
        border-color: var(--color-accent-gold, #FFC400);
        box-shadow: 0 8px 24px rgba(3, 27, 54, 0.12);

        .product-img {
          transform: scale(1.05);
        }

        .quick-view-overlay {
          opacity: 1;
        }

        .btn-consultar {
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          color: #ffffff;
          border-color: transparent;
        }
      }
    }

    .product-image-box {
      width: 100%;
      height: 175px;
      background-color: #F8FAFC;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.85rem;
      overflow: hidden;
      border-bottom: 1px solid var(--color-border-light, #f1f5f9);
      position: relative;
    }

    .badge-pill {
      position: absolute;
      top: 0.6rem;
      font-size: 0.65rem;
      font-weight: 800;
      padding: 0.2rem 0.55rem;
      border-radius: 12px;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      z-index: 2;

      &.highlight {
        left: 0.6rem;
        background-color: #FFC400;
        color: #031B36;
      }

      &.brand {
        right: 0.6rem;
        background-color: #031B36;
        color: #ffffff;
      }
    }

    .product-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      transition: transform 250ms ease;
    }

    .quick-view-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: rgba(3, 27, 54, 0.85);
      color: #ffffff;
      padding: 0.4rem;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 200ms ease;
    }

    .quick-view-text {
      font-size: 0.75rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.3rem;
    }

    .product-content {
      padding: 0.95rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex: 1;
    }

    .product-category-tag {
      display: inline-block;
      font-size: 0.7rem;
      font-weight: 700;
      color: var(--color-text-muted, #64748b);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 0.3rem;
    }

    .product-title {
      font-size: 0.925rem;
      font-weight: 700;
      color: var(--color-primary-dark, #031B36);
      line-height: 1.35;
      margin-bottom: 1rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      min-height: 2.5rem;
    }

    .product-card-footer {
      margin-top: auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
    }

    .btn-details {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.3rem;
      background-color: #f1f5f9;
      color: #031B36;
      font-size: 0.8rem;
      font-weight: 700;
      padding: 0.5rem 0.5rem;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      cursor: pointer;
      transition: all 200ms ease;

      &:hover {
        background-color: #e2e8f0;
        border-color: #94a3b8;
      }
    }

    .btn-consultar {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.3rem;
      background-color: var(--color-bg-light, #f8fafc);
      color: var(--color-primary-dark, #031B36);
      font-size: 0.8rem;
      font-weight: 700;
      padding: 0.5rem 0.5rem;
      border: 1.5px solid var(--color-border, #e2e8f0);
      border-radius: 6px;
      text-decoration: none;
      transition: all 200ms ease;
    }
  `]
})
export class ProductCardComponent {
  private catalogService = inject(CatalogService);
  private waService = inject(WhatsappService);

  product = input.required<Product>();

  openDetails(): void {
    this.catalogService.openProductDetail(this.product());
  }

  get whatsappUrl(): string {
    const rawMessage = `Olá! Vim pelo site do Armazém TC e gostaria de consultar o produto: ${this.product().name}.`;
    return this.waService.getLink(rawMessage);
  }
}
