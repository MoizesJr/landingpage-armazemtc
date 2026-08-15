import { Component, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WhatsappService } from '../../../core/services/whatsapp.service';
import { BUSINESS_CONFIG } from '../../../core/config/business.config';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    @if (mode() === 'floating') {
      <div class="whatsapp-floating-container">
        <a
          [href]="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="whatsapp-fab"
          aria-label="Falar com o Armazém TC pelo WhatsApp"
        >
          <app-icon name="whatsapp" [size]="24"></app-icon>
          <span class="fab-label">Fale conosco</span>
        </a>
      </div>
    } @else {
      <a
        [href]="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        [class]="'btn-whatsapp ' + customClass()"
      >
        <app-icon name="whatsapp" [size]="iconSize()"></app-icon>
        <span>{{ label() }}</span>
      </a>
    }
  `,
  styles: [`
    /* Floating FAB */
    .whatsapp-floating-container {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 999;
      animation: fabEntrance 500ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .whatsapp-fab {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.55rem;
      background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
      color: #ffffff;
      border-radius: var(--radius-full);
      box-shadow: 0 4px 16px rgba(37, 211, 102, 0.35);
      padding: 0.75rem 1.2rem;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.875rem;
      transition: transform 200ms ease, box-shadow 200ms ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(37, 211, 102, 0.5);
      }

      /* Mobile: Only Icon */
      @media (max-width: 640px) {
        width: 54px;
        height: 54px;
        padding: 0;

        .fab-label {
          display: none;
        }
      }
    }

    /* Button Inline */
    .btn-whatsapp {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
      color: #ffffff;
      font-weight: 700;
      font-size: 0.925rem;
      padding: 0.8rem 1.4rem;
      border-radius: var(--radius-md);
      box-shadow: 0 4px 14px rgba(37, 211, 102, 0.3);
      transition: transform 200ms ease, box-shadow 200ms ease;
      text-decoration: none;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 18px rgba(37, 211, 102, 0.45);
      }

      &.btn-full {
        width: 100%;
      }
    }

    /* One-time entrance animation on initial page load (NO infinite loop) */
    @keyframes fabEntrance {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.9);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `]
})
export class WhatsappButtonComponent {
  private waService = inject(WhatsappService);

  mode = input<'floating' | 'inline'>('inline');
  label = input<string>('Consultar no WhatsApp');
  customText = input<string>();
  customClass = input<string>('');
  iconSize = input<number>(20);

  get whatsappUrl(): string {
    return this.waService.getLink(this.customText() || BUSINESS_CONFIG.whatsappMessage);
  }
}
