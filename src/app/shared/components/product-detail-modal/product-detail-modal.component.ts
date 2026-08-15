import { Component, input, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/config/products.data';
import { WhatsappService } from '../../../core/services/whatsapp.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-product-detail-modal',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    @if (product()) {
      <div class="modal-overlay" (click)="onClose()" (keyup.escape)="onClose()" tabindex="0" role="dialog" aria-modal="true">
        <div class="modal-card" (click)="$event.stopPropagation()">
          <button class="btn-close" (click)="onClose()" aria-label="Fechar detalhes do produto">
            <app-icon name="x" [size]="20"></app-icon>
          </button>

          <div class="modal-grid">
            <!-- Left: Studio Image with Badges -->
            <div class="image-column">
              <div class="badge-container">
                @if (product()?.badge) {
                  <span class="badge-tag highlight">{{ product()?.badge }}</span>
                }
                @if (product()?.brand) {
                  <span class="badge-tag brand">{{ product()?.brand }}</span>
                }
              </div>

              <div class="img-wrapper">
                <img
                  [src]="product()?.image"
                  [alt]="product()?.alt || product()?.name"
                  class="product-modal-img"
                />
              </div>
            </div>

            <!-- Right: Detailed Content -->
            <div class="info-column">
              <span class="category-header">{{ product()?.category }}</span>
              <h2 class="product-name">{{ product()?.name }}</h2>

              @if (product()?.description) {
                <p class="product-desc">{{ product()?.description }}</p>
              }

              <!-- Technical Specs List -->
              @if (product()?.specs && product()?.specs?.length) {
                <div class="specs-section">
                  <h4 class="specs-title">
                    <app-icon name="check-circle" [size]="16"></app-icon>
                    Especificações Técnicas
                  </h4>
                  <ul class="specs-list">
                    @for (spec of product()?.specs; track spec) {
                      <li>{{ spec }}</li>
                    }
                  </ul>
                </div>
              }

              <!-- Recommended Applications -->
              @if (product()?.applications) {
                <div class="apps-section">
                  <h4 class="apps-title">
                    <app-icon name="tool" [size]="16"></app-icon>
                    Onde Utilizar
                  </h4>
                  <p class="apps-text">{{ product()?.applications }}</p>
                </div>
              }

              <!-- Footer CTA Buttons -->
              <div class="modal-actions">
                <a
                  [href]="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-wa-quote"
                  [attr.aria-label]="'Consultar preço e disponibilidade de ' + product()?.name + ' via WhatsApp'"
                >
                  <app-icon name="whatsapp" [size]="20"></app-icon>
                  <span>Consultar Disponibilidade no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-color: rgba(3, 27, 54, 0.7);
      backdrop-filter: blur(4px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
      animation: fadeIn 200ms ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .modal-card {
      background-color: #ffffff;
      border-radius: var(--radius-md, 12px);
      max-width: 860px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
      border: 1px solid rgba(0, 0, 0, 0.1);
      padding: 2rem;
      animation: slideUp 250ms ease-out;
    }

    @keyframes slideUp {
      from { transform: translateY(15px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .btn-close {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: #f1f5f9;
      border: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
      cursor: pointer;
      transition: all 200ms ease;
      z-index: 10;

      &:hover {
        background-color: #e2e8f0;
        color: #0f172a;
      }
    }

    .modal-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;

      @media (min-width: 768px) {
        grid-template-columns: 360px 1fr;
      }
    }

    .image-column {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      background-color: #f8fafc;
      border-radius: 12px;
      padding: 1.5rem;
      border: 1px solid #e2e8f0;
    }

    .badge-container {
      position: absolute;
      top: 0.85rem;
      left: 0.85rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      z-index: 2;
    }

    .badge-tag {
      font-size: 0.725rem;
      font-weight: 800;
      padding: 0.25rem 0.65rem;
      border-radius: 20px;
      text-transform: uppercase;
      letter-spacing: 0.03em;

      &.highlight {
        background-color: #FFC400;
        color: #031B36;
      }

      &.brand {
        background-color: #031B36;
        color: #ffffff;
      }
    }

    .img-wrapper {
      width: 100%;
      height: 280px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .product-modal-img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    .info-column {
      display: flex;
      flex-direction: column;
    }

    .category-header {
      font-size: 0.775rem;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.35rem;
    }

    .product-name {
      font-size: 1.35rem;
      font-weight: 800;
      color: #031B36;
      line-height: 1.3;
      margin-bottom: 0.75rem;
    }

    .product-desc {
      font-size: 0.925rem;
      color: #475569;
      line-height: 1.5;
      margin-bottom: 1.25rem;
    }

    .specs-section, .apps-section {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 1rem;
      margin-bottom: 1rem;
    }

    .specs-title, .apps-title {
      font-size: 0.875rem;
      font-weight: 700;
      color: #031B36;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      margin-bottom: 0.5rem;
    }

    .specs-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      li {
        font-size: 0.85rem;
        color: #334155;
        position: relative;
        padding-left: 1rem;

        &::before {
          content: '•';
          position: absolute;
          left: 0.25rem;
          color: #FFC400;
          font-weight: bold;
        }
      }
    }

    .apps-text {
      font-size: 0.85rem;
      color: #334155;
      line-height: 1.4;
      margin: 0;
    }

    .modal-actions {
      margin-top: 1rem;
    }

    .btn-wa-quote {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.6rem;
      width: 100%;
      background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
      color: #ffffff;
      font-size: 0.95rem;
      font-weight: 700;
      padding: 0.85rem 1.25rem;
      border-radius: 8px;
      text-decoration: none;
      box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
      transition: all 200ms ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 18px rgba(37, 211, 102, 0.4);
      }
    }
  `]
})
export class ProductDetailModalComponent {
  private waService = inject(WhatsappService);

  product = input<Product | null>(null);
  closeModal = output<void>();

  onClose(): void {
    this.closeModal.emit();
  }

  get whatsappUrl(): string {
    const prod = this.product();
    if (!prod) return '';
    const rawMessage = `Olá! Vim pelo site do Armazém TC e gostaria de consultar a disponibilidade e preço do produto:\n\n*${prod.name}*\nCategoria: ${prod.category}${prod.brand ? '\nMarca: ' + prod.brand : ''}\n\nPoderiam me informar valores e formas de entrega?`;
    return this.waService.getLink(rawMessage);
  }
}
