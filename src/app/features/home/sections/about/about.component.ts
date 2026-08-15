import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../../../core/config/business.config';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section id="sobre" class="about-section">
      <div class="container">
        <div class="about-grid">
          <!-- Left Column: Institutional Content -->
          <div class="about-content">
            <span class="eyebrow">ARMAZÉM TC</span>

            <h2 class="about-title">
              Praticidade para encontrar o que você precisa.
            </h2>

            <p class="about-description">
              Oferecemos uma linha selecionada de ferragens, materiais elétricos, adesivos e utilidades para facilitar suas compras com agilidade e confiança.
            </p>

            <a
              [href]="business.instagram"
              target="_blank"
              rel="noopener noreferrer"
              class="instagram-link"
              aria-label="Conheça nosso Instagram Armazém TC"
            >
              <span>Conheça nosso Instagram</span>
              <app-icon name="arrow-right" [size]="15"></app-icon>
            </a>
          </div>

          <!-- Right Column: 4 Differentials -->
          <div class="differentials-grid">
            <div class="differential-card">
              <div class="differential-icon">
                <app-icon name="shield" [size]="20"></app-icon>
              </div>
              <div class="differential-text">
                <h3>Variedade de produtos</h3>
                <p>Linhas completas para manutenção, reparos e o dia a dia.</p>
              </div>
            </div>

            <div class="differential-card">
              <div class="differential-icon">
                <app-icon name="building" [size]="20"></app-icon>
              </div>
              <div class="differential-text">
                <h3>Atendimento próximo</h3>
                <p>Equipe pronta para ajudar você a encontrar o item ideal.</p>
              </div>
            </div>

            <div class="differential-card">
              <div class="differential-icon">
                <app-icon name="check" [size]="20"></app-icon>
              </div>
              <div class="differential-text">
                <h3>Compra prática</h3>
                <p>Processo simples, ágil e sem burocracia para sua rotina.</p>
              </div>
            </div>

            <div class="differential-card">
              <div class="differential-icon">
                <app-icon name="whatsapp" [size]="20"></app-icon>
              </div>
              <div class="differential-text">
                <h3>Atendimento pelo WhatsApp</h3>
                <p>Consulte a disponibilidade de produtos direto pelo celular.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      background: linear-gradient(135deg, #031B36 0%, #062A50 100%);
      color: var(--color-white);
      padding: 4.5rem 0;
      overflow: hidden;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 3rem;
      align-items: center;

      @media (min-width: 992px) {
        grid-template-columns: 1fr 1fr;
        gap: 4rem;
      }
    }

    /* Left Column */
    .about-content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .eyebrow {
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--color-accent-gold);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 0.6rem;
    }

    .about-title {
      font-size: 1.85rem;
      font-weight: 800;
      color: var(--color-white);
      line-height: 1.25;
      letter-spacing: -0.02em;
      margin-bottom: 0.85rem;

      @media (min-width: 768px) {
        font-size: 2.25rem;
      }
    }

    .about-description {
      font-size: 0.95rem;
      color: #cbd5e1;
      line-height: 1.6;
      margin-bottom: 1.5rem;
      max-width: 500px;
    }

    .instagram-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      color: var(--color-accent-gold);
      font-weight: 700;
      font-size: 0.9rem;
      text-decoration: none;
      transition: color 200ms ease;

      app-icon {
        transition: transform 200ms ease;
      }

      &:hover {
        color: var(--color-accent-yellow);

        app-icon {
          transform: translateX(4px);
        }
      }
    }

    /* Right Column (4 Differentials) */
    .differentials-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;

      @media (min-width: 576px) {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .differential-card {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-md);
      padding: 1.1rem;
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
      transition: border-color 200ms ease, background-color 200ms ease, transform 200ms ease;

      &:hover {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 196, 0, 0.35);
        transform: translateY(-2px);
      }
    }

    .differential-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      background-color: rgba(255, 196, 0, 0.12);
      color: var(--color-accent-gold);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .differential-text {
      display: flex;
      flex-direction: column;

      h3 {
        font-size: 0.9rem;
        font-weight: 700;
        color: var(--color-white);
        margin-bottom: 0.2rem;
      }

      p {
        font-size: 0.8rem;
        color: #94a3b8;
        line-height: 1.4;
      }
    }
  `]
})
export class AboutSectionComponent {
  readonly business = BUSINESS_CONFIG;
}
