import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../../core/config/business.config';
import { WhatsappService } from '../../../core/services/whatsapp.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <footer class="site-footer">
      <div class="container footer-container">
        <!-- Col 1: Logo & Short Description -->
        <div class="footer-col brand-col">
          <div class="footer-logo-wrapper">
            <img
              src="assets/brand/armazem-tc-logo-full.jpg"
              alt="Armazém TC"
              class="footer-logo-img"
              width="240"
              height="160"
              loading="lazy"
            />
          </div>
          <p class="footer-tagline">
            Ferragens, materiais elétricos e utilidades.
          </p>
        </div>

        <!-- Col 2: Quick Links -->
        <div class="footer-col">
          <h4 class="footer-heading">Navegação</h4>
          <ul class="footer-nav-list">
            <li><a href="#inicio">Início</a></li>
            <li><a href="#produtos">Produtos</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#como-chegar">Como Chegar</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>

        <!-- Col 3: Contact & Social -->
        <div class="footer-col">
          <h4 class="footer-heading">Contato & Localização</h4>
          <ul class="footer-contact-list">
            <li>
              <a [href]="waLink" target="_blank" rel="noopener noreferrer" class="contact-link">
                <app-icon name="whatsapp" [size]="15"></app-icon>
                <span>WhatsApp: {{ business.phoneFormatted }}</span>
              </a>
            </li>
            <li>
              <a [href]="business.instagram" target="_blank" rel="noopener noreferrer" class="contact-link">
                <app-icon name="instagram" [size]="15"></app-icon>
                <span>Instagram: &#64;armazemtc2025</span>
              </a>
            </li>
            <li class="contact-location">
              <app-icon name="location" [size]="15" class="location-icon"></app-icon>
              <div class="location-text-group">
                <span>Rua Hugo Carneiro, 104</span>
                <span class="sub-locality">Ibura (Alto da Bela Vista)</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Line -->
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; {{ currentYear }} {{ business.name }}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      background-color: #021226;
      color: rgba(255, 255, 255, 0.8);
      padding-top: 2.75rem;
      border-top: 3px solid var(--color-accent-gold);
    }

    .footer-container {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
      padding-bottom: 2.25rem;

      @media (min-width: 576px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (min-width: 992px) {
        grid-template-columns: 1.5fr 1fr 1.2fr;
      }
    }

    .footer-col {
      display: flex;
      flex-direction: column;
    }

    .footer-logo-wrapper {
      margin-bottom: 0.75rem;
    }

    .footer-logo-img {
      max-width: 220px;
      height: auto;
      object-fit: contain;
      display: block;
      border-radius: var(--radius-sm, 4px);
    }

    .footer-tagline {
      font-size: 0.85rem;
      color: #94a3b8;
      line-height: 1.5;
    }

    .footer-heading {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--color-white);
      margin-bottom: 0.85rem;
    }

    .footer-nav-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;

      li a {
        font-size: 0.85rem;
        color: #cbd5e1;
        text-decoration: none;
        transition: color 200ms ease;

        &:hover {
          color: var(--color-accent-gold);
        }
      }
    }

    .footer-contact-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .contact-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.85rem;
      color: #cbd5e1;
      text-decoration: none;
      transition: color 200ms ease;

      app-icon {
        color: var(--color-accent-gold);
      }

      &:hover {
        color: var(--color-white);
      }
    }

    .contact-location {
      display: flex;
      align-items: flex-start;
      gap: 0.45rem;
      font-size: 0.85rem;
      color: #94a3b8;
      line-height: 1.3;

      .location-icon {
        color: var(--color-accent-gold);
        margin-top: 2px;
        flex-shrink: 0;
      }

      .location-text-group {
        display: flex;
        flex-direction: column;
      }

      .sub-locality {
        font-size: 0.78rem;
        color: #cbd5e1;
      }
    }

    .footer-bottom {
      background-color: #010c1a;
      padding: 1.1rem 0;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 0.8rem;
      color: #64748b;
      text-align: center;
    }
  `]
})
export class FooterComponent {
  private waService = inject(WhatsappService);

  readonly business = BUSINESS_CONFIG;
  readonly currentYear = new Date().getFullYear();

  get waLink(): string {
    return this.waService.getLink();
  }
}
