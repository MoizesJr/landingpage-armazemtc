import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BUSINESS_CONFIG } from '../../../../core/config/business.config';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { CatalogService } from '../../../../core/services/catalog.service';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, SectionTitleComponent, IconComponent],
  template: `
    <section id="contato" class="contact-section">
      <div class="container">
        <app-section-title
          title="Fale Conosco & Orçamentos"
          subtitle="Tire suas dúvidas ou consulte a disponibilidade de qualquer produto direto com nossa equipe."
          align="center"
        ></app-section-title>

        <div class="contact-grid">
          <!-- Form Box (WhatsApp Quote Form) -->
          <div class="quote-form-card">
            <div class="form-header">
              <div class="form-header-icon">
                <app-icon name="quote" [size]="22"></app-icon>
              </div>
              <div>
                <h3>Consultar Produto ou Orçamento</h3>
                <p>Receba atendimento rápido pelo WhatsApp</p>
              </div>
            </div>

            <form (ngSubmit)="sendQuoteToWhatsapp()" #quoteForm="ngForm" class="quote-form">
              <div class="form-group">
                <label for="customerName">Seu Nome (Opcional)</label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  [(ngModel)]="name"
                  placeholder="Ex: Maria"
                />
              </div>

              <div class="form-group">
                <label for="productQuery">Qual produto você procura? *</label>
                <textarea
                  id="productQuery"
                  name="productQuery"
                  [(ngModel)]="productDetails"
                  rows="3"
                  required
                  placeholder="Descreva o produto, modelo ou dúvida que deseja consultar no Armazém TC..."
                ></textarea>
              </div>

              <button
                type="submit"
                class="btn-primary btn-submit-wa"
                [disabled]="!productDetails.trim()"
              >
                <app-icon name="whatsapp" [size]="20"></app-icon>
                <span>Consultar pelo WhatsApp</span>
              </button>
            </form>
          </div>

          <!-- Info Sidebar (Verified Details Only) -->
          <div class="contact-info-card">
            <div class="info-card-header">
              <h3>Canais Oficiais</h3>
              <p>Atendimento rápido e personalizado</p>
            </div>

            <div class="info-details-list">
              <div class="info-detail-item">
                <div class="detail-icon"><app-icon name="phone" [size]="20"></app-icon></div>
                <div>
                  <span class="detail-label">WhatsApp / Telefone</span>
                  <a [href]="waDirectLink" target="_blank" rel="noopener noreferrer" class="detail-value highlight">
                    {{ business.phoneFormatted }}
                  </a>
                </div>
              </div>

              <div class="info-detail-item">
                <div class="detail-icon"><app-icon name="location" [size]="20"></app-icon></div>
                <div>
                  <span class="detail-label">Endereço Oficial</span>
                  <span class="detail-value">{{ business.address }}</span>
                </div>
              </div>

              <div class="info-detail-item">
                <div class="detail-icon"><app-icon name="instagram" [size]="20"></app-icon></div>
                <div>
                  <span class="detail-label">Instagram Oficial</span>
                  <a [href]="business.instagram" target="_blank" rel="noopener noreferrer" class="detail-value">
                    &#64;armazemtc2025
                  </a>
                </div>
              </div>
            </div>

            <!-- Direct WhatsApp CTA Box -->
            <div class="direct-wa-box">
              <p>Preferência por atendimento imediato?</p>
              <a [href]="waDirectLink" target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-full">
                <app-icon name="whatsapp" [size]="20"></app-icon>
                <span>Abrir conversa no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      padding: 4.5rem 0;
      background-color: var(--color-bg-light);
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;

      @media (min-width: 992px) {
        grid-template-columns: 1.15fr 0.85fr;
      }
    }

    .quote-form-card {
      background-color: var(--color-white);
      border-radius: var(--radius-lg);
      padding: 2rem;
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-sm);
    }

    .form-header {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--color-border-light);

      .form-header-icon {
        width: 42px;
        height: 42px;
        border-radius: var(--radius-md);
        background-color: rgba(255, 196, 0, 0.18);
        color: #b38600;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      h3 {
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--color-primary-dark);
      }

      p {
        font-size: 0.85rem;
        color: var(--color-text-muted);
      }
    }

    .quote-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;

      label {
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--color-primary-dark);
      }

      input, textarea {
        width: 100%;
        padding: 0.75rem 0.9rem;
        border: 1.5px solid var(--color-border);
        border-radius: var(--radius-md);
        font-size: 0.9rem;
        color: var(--color-text-dark);
        background-color: var(--color-bg-light);
        outline: none;
        transition: all 200ms ease;

        &:focus {
          border-color: var(--color-primary-dark);
          background-color: var(--color-white);
          box-shadow: 0 0 0 3px rgba(3, 27, 54, 0.08);
        }
      }
    }

    .btn-submit-wa {
      width: 100%;
      padding: 0.9rem;
      font-size: 0.95rem;

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    /* Info Sidebar */
    .contact-info-card {
      background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary-navy) 100%);
      color: var(--color-white);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow-navy);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .info-card-header {
      margin-bottom: 1.5rem;

      h3 {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--color-white);
        margin-bottom: 0.25rem;
      }

      p {
        font-size: 0.875rem;
        color: #cbd5e1;
      }
    }

    .info-details-list {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      margin-bottom: 2rem;
    }

    .info-detail-item {
      display: flex;
      align-items: flex-start;
      gap: 0.85rem;

      .detail-icon {
        width: 38px;
        height: 38px;
        border-radius: var(--radius-md);
        background: rgba(255, 196, 0, 0.15);
        color: var(--color-accent-gold);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
    }

    .detail-label {
      display: block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #94a3b8;
    }

    .detail-value {
      display: block;
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--color-white);
      text-decoration: none;

      &.highlight {
        color: var(--color-accent-gold);
        font-weight: 800;
        font-size: 1.1rem;
      }
    }

    .direct-wa-box {
      background: rgba(255, 255, 255, 0.08);
      border: 1px dashed rgba(255, 255, 255, 0.2);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      text-align: center;

      p {
        font-size: 0.85rem;
        color: #cbd5e1;
        margin-bottom: 0.85rem;
      }
    }
  `]
})
export class ContactSectionComponent {
  private waService = inject(WhatsappService);

  readonly business = BUSINESS_CONFIG;

  name = '';
  productDetails = '';

  get waDirectLink(): string {
    return this.waService.getLink();
  }

  sendQuoteToWhatsapp(): void {
    if (!this.productDetails.trim()) return;

    const link = this.waService.getQuoteRequestLink(
      this.name,
      this.productDetails
    );

    window.open(link, '_blank', 'noopener,noreferrer');
  }
}
