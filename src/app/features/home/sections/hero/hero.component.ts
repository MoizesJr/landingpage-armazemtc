import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../../../core/config/business.config';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section id="inicio" class="hero-section">
      <!-- Full-bleed background image -->
      <img
        src="assets/hero/hero-armazemtc.png"
        alt=""
        aria-hidden="true"
        class="hero-bg-img"
        fetchpriority="high"
        width="1200"
        height="600"
      />

      <!-- Premium Overlays (Cinematic Gradient & Subtle Warm Glow) -->
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="hero-glow-overlay" aria-hidden="true"></div>

      <!-- Main Content Aligned Left -->
      <div class="container hero-container">
        <div class="hero-content">
          <h1 class="hero-title">
            Ferragens e utilidades <span class="highlight-yellow">para o que você precisar.</span>
          </h1>

          <p class="hero-subtitle">
            Produtos para manutenção, instalações, reparos e o dia a dia, com atendimento rápido e prático.
          </p>

          <!-- CTAs -->
          <div class="hero-actions">
            <a
              [href]="waLink"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary btn-hero-primary"
              aria-label="Consultar produtos com o Armazém TC pelo WhatsApp"
            >
              <app-icon name="whatsapp" [size]="20"></app-icon>
              <span>Consultar pelo WhatsApp</span>
            </a>

            <a
              href="#produtos"
              class="btn-secondary btn-hero-secondary"
              aria-label="Ver produtos do catálogo"
            >
              <span>Ver produtos</span>
            </a>
          </div>

          <!-- Micro-benefits line -->
          <div class="micro-benefits-line" role="list">
            <div class="benefit-item" role="listitem">
              <app-icon name="check" [size]="15" class="check-icon"></app-icon>
              <span>Variedade de produtos</span>
            </div>
            <div class="benefit-item" role="listitem">
              <app-icon name="check" [size]="15" class="check-icon"></app-icon>
              <span>Atendimento rápido</span>
            </div>
            <div class="benefit-item" role="listitem">
              <app-icon name="check" [size]="15" class="check-icon"></app-icon>
              <span>Compra prática</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      position: relative;
      width: 100%;
      background-color: var(--color-primary-dark, #031B36);
      color: var(--color-white);
      padding: 3.5rem 0;
      min-height: 520px;
      display: flex;
      align-items: center;
      overflow: hidden;

      @media (min-width: 992px) {
        height: 550px;
        max-height: 570px;
        padding: 0;
      }
    }

    .hero-bg-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 72% center;
      filter: saturate(0.92) contrast(0.96) brightness(0.84);
      z-index: 1;

      @media (max-width: 768px) {
        object-position: 65% center;
        filter: saturate(0.85) contrast(0.92) brightness(0.68);
      }
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      z-index: 2;
      background: linear-gradient(
        90deg,
        rgba(3, 27, 54, 0.98) 0%,
        rgba(3, 27, 54, 0.92) 28%,
        rgba(3, 27, 54, 0.68) 52%,
        rgba(3, 27, 54, 0.32) 76%,
        rgba(3, 27, 54, 0.12) 100%
      );

      @media (max-width: 991px) {
        background: linear-gradient(
          180deg,
          rgba(3, 27, 54, 0.92) 0%,
          rgba(3, 27, 54, 0.78) 50%,
          rgba(3, 27, 54, 0.60) 100%
        );
      }
    }

    .hero-glow-overlay {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
      background: radial-gradient(
        circle at 75% 50%,
        rgba(255, 196, 0, 0.04),
        transparent 55%
      );
    }

    .hero-container {
      position: relative;
      z-index: 4;
      width: 100%;
    }

    .hero-content {
      display: flex;
      flex-direction: column;
      max-width: 580px;
    }

    .hero-title {
      font-size: 2.1rem;
      font-weight: 800;
      line-height: 1.18;
      color: var(--color-white);
      letter-spacing: -0.025em;
      margin-bottom: 1rem;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);

      @media (min-width: 768px) {
        font-size: 2.75rem;
      }

      @media (min-width: 1200px) {
        font-size: 3.05rem;
      }

      .highlight-yellow {
        color: var(--color-accent-gold, #FFC400);
        display: inline;
      }
    }

    .hero-subtitle {
      font-size: 1.05rem;
      color: #e2e8f0;
      line-height: 1.6;
      margin-bottom: 1.85rem;
      max-width: 500px;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);

      @media (min-width: 768px) {
        font-size: 1.125rem;
      }
    }

    /* Actions */
    .hero-actions {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      margin-bottom: 1.85rem;

      @media (min-width: 576px) {
        flex-direction: row;
        align-items: center;
      }
    }

    .btn-hero-primary {
      padding: 0.85rem 1.6rem;
      font-size: 0.95rem;
      box-shadow: 0 4px 16px rgba(37, 211, 102, 0.35);
    }

    .btn-hero-secondary {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.28);
      color: var(--color-white);
      padding: 0.85rem 1.6rem;
      font-size: 0.95rem;
      box-shadow: none;

      &:hover {
        background: rgba(255, 255, 255, 0.18);
        border-color: rgba(255, 196, 0, 0.5);
        color: var(--color-accent-gold);
        transform: translateY(-2px);
      }
    }

    /* Micro-benefits line */
    .micro-benefits-line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.5rem;
      padding-top: 1.15rem;
      border-top: 1px solid rgba(255, 255, 255, 0.14);
    }

    .benefit-item {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.85rem;
      font-weight: 600;
      color: #f1f5f9;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);

      .check-icon {
        color: var(--color-accent-gold, #FFC400);
        flex-shrink: 0;
      }
    }
  `]
})
export class HeroSectionComponent {
  private waService = inject(WhatsappService);
  readonly business = BUSINESS_CONFIG;

  get waLink(): string {
    return this.waService.getLink('Olá! Vim pelo site do Armazém TC e gostaria de consultar um produto.');
  }
}
