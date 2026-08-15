import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../../../core/config/business.config';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-instagram',
  standalone: true,
  imports: [CommonModule, SectionTitleComponent, IconComponent],
  template: `
    <section class="instagram-section">
      <div class="container">
        <!-- Section Header -->
        <div class="instagram-header">
          <app-section-title
            title="Novidades no Armazém TC"
            subtitle="Acompanhe produtos, novidades e informações pelo nosso Instagram."
            align="center"
          ></app-section-title>
        </div>

        <!-- 4 Elegant "Em Breve" Placeholder Cards -->
        <div class="placeholder-grid" role="list">
          @for (card of placeholderCards; track card.id) {
            <div class="coming-soon-card" role="listitem">
              <div class="icon-wrapper">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="box-svg"
                  aria-hidden="true"
                >
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
                  <path d="m3.3 7 8.7 5 8.7-5"></path>
                  <path d="M12 22V12"></path>
                </svg>
                <span class="yellow-dot" aria-hidden="true"></span>
              </div>

              <span class="coming-soon-badge">EM BREVE</span>
              <p class="coming-soon-desc">Novidades e atualizações chegando para você!</p>
            </div>
          }
        </div>

        <!-- Integrated Sophisticated Instagram Banner -->
        <div class="instagram-banner-box">
          <div class="banner-info">
            <div class="banner-icon-box">
              <app-icon name="instagram" [size]="22"></app-icon>
            </div>
            <div class="banner-text">
              <h3 class="banner-title">Siga nosso Instagram</h3>
              <p class="banner-sub">Fique por dentro das novidades, lançamentos e dicas para sua obra.</p>
            </div>
          </div>

          <a
            [href]="business.instagram"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary btn-insta-handle"
            aria-label="Seguir o Armazém TC no Instagram @armazemtc2025"
          >
            <app-icon name="instagram" [size]="18"></app-icon>
            <span>&#64;armazemtc2025</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .instagram-section {
      padding: 3.25rem 0 3.75rem 0;
      background-color: var(--color-white, #ffffff);
    }

    .instagram-header {
      margin-bottom: 1.5rem;
    }

    /* 4 Placeholder Cards Grid */
    .placeholder-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.15rem;
      margin-bottom: 1.75rem;

      @media (max-width: 1023px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 575px) {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    /* Hide cards 3 & 4 on mobile to keep section compact */
    @media (max-width: 575px) {
      .coming-soon-card:nth-child(n+3) {
        display: none;
      }
    }

    .coming-soon-card {
      background-color: #ffffff;
      border: 1px dashed #cbd5e1;
      border-radius: var(--radius-lg, 12px);
      padding: 1.75rem 1.25rem;
      box-shadow: 0 2px 10px rgba(3, 27, 54, 0.03);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      height: 210px;
      transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;

      &:hover {
        border-color: var(--color-accent-gold, #FFC400);
        transform: translateY(-2px);
        box-shadow: 0 4px 16px rgba(3, 27, 54, 0.06);

        .icon-wrapper {
          background-color: rgba(255, 196, 0, 0.15);
          color: #031B36;
        }
      }
    }

    .icon-wrapper {
      position: relative;
      width: 52px;
      height: 52px;
      border-radius: 12px;
      background-color: #f1f5f9;
      color: #031B36;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 0.85rem;
      transition: background-color 200ms ease;
    }

    .box-svg {
      color: #031B36;
    }

    .yellow-dot {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--color-accent-gold, #FFC400);
      box-shadow: 0 0 0 2px #ffffff;
    }

    .coming-soon-badge {
      font-family: var(--font-heading);
      font-size: 0.95rem;
      font-weight: 800;
      color: var(--color-primary-dark, #031B36);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 0.35rem;
    }

    .coming-soon-desc {
      font-size: 0.8rem;
      color: #64748b;
      line-height: 1.4;
      max-width: 190px;
    }

    /* Integrated Instagram Banner Box */
    .instagram-banner-box {
      background: linear-gradient(135deg, #f8fafc 0%, #eef2f6 100%);
      border: 1px solid #e2e8f0;
      border-radius: var(--radius-lg, 12px);
      padding: 1.25rem 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
      text-align: center;

      @media (min-width: 768px) {
        flex-direction: row;
        justify-content: space-between;
        text-align: left;
      }
    }

    .banner-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .banner-icon-box {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      background-color: var(--color-primary-dark, #031B36);
      color: var(--color-accent-gold, #FFC400);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 3px 10px rgba(3, 27, 54, 0.15);
    }

    .banner-text {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }

    .banner-title {
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--color-primary-dark, #031B36);
    }

    .banner-sub {
      font-size: 0.85rem;
      color: #64748b;
    }

    .btn-insta-handle {
      padding: 0.7rem 1.35rem;
      white-space: nowrap;
      font-size: 0.875rem;
      display: flex;
      align-items: center;
      gap: 0.45rem;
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
export class InstagramSectionComponent {
  readonly business = BUSINESS_CONFIG;

  readonly placeholderCards = [
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 }
  ];
}
