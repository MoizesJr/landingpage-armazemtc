import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BUSINESS_CONFIG } from '../../../../core/config/business.config';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section id="como-chegar" class="location-section">
      <div class="container">
        <div class="location-grid">
          <!-- Left 40%: Info Box -->
          <div class="location-info-card">
            <div class="info-eyebrow">
              <app-icon name="location" [size]="14" class="eyebrow-icon"></app-icon>
              <span>VISITE O ARMAZÉM TC</span>
            </div>

            <h2 class="location-title">Como chegar</h2>

            <div class="address-box">
              <span class="address-street">Rua Hugo Carneiro, nº 104</span>
              <span class="address-sub">Ibura (Alto da Bela Vista)</span>
            </div>

            <p class="location-desc">
              Venha conhecer nossa loja física. Atendimento especializado e pronta entrega em ferragens, materiais elétricos e utilidades.
            </p>

            <a
              [href]="mapsSearchUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary btn-maps"
              aria-label="Abrir localização do Armazém TC no Google Maps em nova aba"
            >
              <app-icon name="arrow-right" [size]="18"></app-icon>
              <span>Abrir no Google Maps</span>
            </a>
          </div>

          <!-- Right 60%: Google Maps Embed Iframe -->
          <div class="map-container">
            <iframe
              [src]="safeMapUrl"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              title="Localização do Armazém TC no Google Maps"
              class="map-iframe"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .location-section {
      padding: 4rem 0;
      background-color: #F6F7F9;
    }

    .location-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.75rem;
      align-items: stretch;

      @media (min-width: 992px) {
        grid-template-columns: 40% 60%;
        gap: 2rem;
      }
    }

    .location-info-card {
      background-color: #ffffff;
      border-radius: var(--radius-lg, 12px);
      padding: 2rem;
      border: 1px solid var(--color-border, #e2e8f0);
      box-shadow: 0 4px 20px rgba(3, 27, 54, 0.06);
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .info-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.75rem;
      font-weight: 800;
      color: #b38600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 0.5rem;

      .eyebrow-icon {
        color: var(--color-accent-gold, #FFC400);
      }
    }

    .location-title {
      font-size: 1.85rem;
      font-weight: 800;
      color: var(--color-primary-dark, #031B36);
      letter-spacing: -0.02em;
      margin-bottom: 1.25rem;
      line-height: 1.2;
    }

    .address-box {
      background-color: #f8fafc;
      border-left: 4px solid var(--color-accent-gold, #FFC400);
      padding: 0.85rem 1rem;
      border-radius: 0 8px 8px 0;
      margin-bottom: 1.1rem;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }

    .address-street {
      font-size: 1rem;
      font-weight: 800;
      color: var(--color-primary-dark, #031B36);
    }

    .address-sub {
      font-size: 0.875rem;
      color: #64748b;
      font-weight: 600;
    }

    .location-desc {
      font-size: 0.875rem;
      color: #64748b;
      line-height: 1.55;
      margin-bottom: 1.6rem;
    }

    .btn-maps {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.85rem 1.4rem;
      background-color: #031B36;
      color: #ffffff;
      font-weight: 700;
      font-size: 0.9rem;
      border-radius: 8px;
      text-decoration: none;
      transition: background-color 200ms ease, transform 200ms ease;
      box-shadow: 0 4px 14px rgba(3, 27, 54, 0.15);

      &:hover {
        background-color: #0a294d;
        transform: translateY(-1px);
      }
    }

    .map-container {
      width: 100%;
      height: 300px;
      border-radius: var(--radius-lg, 12px);
      overflow: hidden;
      border: 1px solid var(--color-border, #e2e8f0);
      box-shadow: 0 4px 20px rgba(3, 27, 54, 0.06);

      @media (min-width: 992px) {
        height: 360px;
      }
    }

    .map-iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }
  `]
})
export class LocationSectionComponent {
  private sanitizer = inject(DomSanitizer);
  readonly business = BUSINESS_CONFIG;

  get mapsSearchUrl(): string {
    return this.business.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.business.address)}`;
  }

  get safeMapUrl(): SafeResourceUrl {
    const rawUrl = `https://maps.google.com/maps?q=${encodeURIComponent(this.business.address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl);
  }
}
