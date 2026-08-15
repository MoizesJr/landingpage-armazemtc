import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../../../core/config/business.config';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-conversion-cta',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section id="contato" class="conversion-cta-section">
      <div class="container">
        <div class="cta-strip">
          <div class="cta-content">
            <h2 class="cta-title">Procurando algum produto?</h2>
            <p class="cta-subtitle">
              Fale com o Armazém TC pelo WhatsApp e consulte disponibilidade.
            </p>
          </div>

          <a
            [href]="waLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary btn-cta-large"
            aria-label="Consultar disponibilidade de produto pelo WhatsApp"
          >
            <app-icon name="whatsapp" [size]="20"></app-icon>
            <span>Consultar pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .conversion-cta-section {
      background-color: var(--color-primary-dark);
      padding: 3.25rem 0;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .cta-strip {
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

    .cta-content {
      max-width: 560px;
    }

    .cta-title {
      font-size: 1.6rem;
      font-weight: 800;
      color: var(--color-white);
      margin-bottom: 0.3rem;
      letter-spacing: -0.02em;

      @media (min-width: 768px) {
        font-size: 1.95rem;
      }
    }

    .cta-subtitle {
      font-size: 0.95rem;
      color: #cbd5e1;
      line-height: 1.5;
    }

    .btn-cta-large {
      padding: 0.85rem 1.8rem;
      font-size: 0.95rem;
      white-space: nowrap;

      @media (max-width: 767px) {
        width: 100%;
        max-width: 320px;
        min-height: 48px;
      }
    }
  `]
})
export class ConversionCtaComponent {
  private waService = inject(WhatsappService);
  readonly business = BUSINESS_CONFIG;

  get waLink(): string {
    return this.waService.getLink();
  }
}
