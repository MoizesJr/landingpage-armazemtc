import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BUSINESS_CONFIG } from '../../../core/config/business.config';
import { WhatsappService } from '../../../core/services/whatsapp.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <header class="site-header" [class.scrolled]="isScrolled()">
      <div class="container header-container">
        <!-- Brand Logo (Left) -->
        <a href="#" class="brand-logo-link" aria-label="Armazém TC - Página Inicial">
          <img
            src="assets/brand/armazem-tc-logo-header.jpg"
            alt="Armazém TC"
            class="header-logo-img"
            width="180"
            height="45"
            loading="eager"
          />
        </a>

        <!-- Central Navigation (Desktop) -->
        <nav class="desktop-nav" aria-label="Navegação Principal">
          <ul class="nav-menu">
            <li><a href="#inicio" class="nav-link">Início</a></li>
            <li><a href="#produtos" class="nav-link">Produtos</a></li>
            <li><a href="#sobre" class="nav-link">Sobre</a></li>
            <li><a href="#como-chegar" class="nav-link">Como Chegar</a></li>
            <li><a href="#contato" class="nav-link">Contato</a></li>
          </ul>
        </nav>

        <!-- Right Action (WhatsApp CTA) -->
        <div class="header-actions">
          <a
            [href]="waLink"
            target="_blank"
            rel="noopener noreferrer"
            class="header-wa-cta"
            aria-label="Consultar produto no WhatsApp do Armazém TC"
          >
            <app-icon name="whatsapp" [size]="18"></app-icon>
            <span class="cta-text">Consultar produto</span>
          </a>

          <!-- Mobile Hamburger Toggle -->
          <button
            class="mobile-toggle-btn"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="isMobileMenuOpen()"
            aria-label="Alternar menu de navegação"
          >
            <app-icon [name]="isMobileMenuOpen() ? 'x' : 'menu'" [size]="24"></app-icon>
          </button>
        </div>
      </div>

      <!-- Mobile Menu Overlay & Drawer -->
      @if (isMobileMenuOpen()) {
        <div class="mobile-overlay" (click)="closeMobileMenu()" aria-hidden="true"></div>
        <div class="mobile-drawer" role="dialog" aria-label="Menu Mobile">
          <div class="drawer-header">
            <a href="#" class="brand-logo-link" (click)="closeMobileMenu()">
              <img
                src="assets/brand/armazem-tc-logo-header.jpg"
                alt="Armazém TC"
                class="mobile-drawer-logo-img"
                width="150"
                height="38"
              />
            </a>
            <button class="close-btn" (click)="closeMobileMenu()" aria-label="Fechar menu">
              <app-icon name="x" [size]="22"></app-icon>
            </button>
          </div>

          <nav class="mobile-nav">
            <ul class="mobile-menu-list">
              <li>
                <a href="#inicio" (click)="closeMobileMenu()" class="mobile-link">
                  <app-icon name="home" [size]="18"></app-icon>
                  <span>Início</span>
                </a>
              </li>
              <li>
                <a href="#produtos" (click)="closeMobileMenu()" class="mobile-link">
                  <app-icon name="filter" [size]="18"></app-icon>
                  <span>Produtos</span>
                </a>
              </li>
              <li>
                <a href="#sobre" (click)="closeMobileMenu()" class="mobile-link">
                  <app-icon name="building" [size]="18"></app-icon>
                  <span>Sobre</span>
                </a>
              </li>
              <li>
                <a href="#como-chegar" (click)="closeMobileMenu()" class="mobile-link">
                  <app-icon name="location" [size]="18"></app-icon>
                  <span>Como Chegar</span>
                </a>
              </li>
              <li>
                <a href="#contato" (click)="closeMobileMenu()" class="mobile-link">
                  <app-icon name="phone" [size]="18"></app-icon>
                  <span>Contato</span>
                </a>
              </li>
            </ul>
          </nav>

          <div class="drawer-footer">
            <a
              [href]="waLink"
              target="_blank"
              rel="noopener noreferrer"
              class="mobile-wa-btn"
              (click)="closeMobileMenu()"
            >
              <app-icon name="whatsapp" [size]="18"></app-icon>
              <span>Consultar produto (WhatsApp)</span>
            </a>
          </div>
        </div>
      }
    </header>
  `,
  styles: [`
    .site-header {
      position: sticky;
      top: 0;
      z-index: 1000;
      background-color: var(--color-primary-dark, #031B36);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      height: 68px;
      display: flex;
      align-items: center;
      transition: height var(--transition-normal), background-color var(--transition-normal), box-shadow var(--transition-normal);

      &.scrolled {
        height: 60px;
        background-color: #021429;
        box-shadow: 0 4px 20px rgba(3, 27, 54, 0.3);
        border-bottom-color: rgba(255, 196, 0, 0.18);
      }
    }

    .header-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    /* Brand Logo */
    .brand-logo-link {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      transition: opacity var(--transition-fast);

      &:hover {
        opacity: 0.95;
      }
    }

    .header-logo-img {
      height: 44px;
      width: auto;
      object-fit: contain;
      display: block;

      @media (max-width: 576px) {
        height: 38px;
      }
    }

    .mobile-drawer-logo-img {
      height: 38px;
      width: auto;
      object-fit: contain;
      display: block;
    }

    /* Desktop Navigation (Centered) */
    .desktop-nav {
      display: none;

      @media (min-width: 860px) {
        display: block;
      }
    }

    .nav-menu {
      display: flex;
      align-items: center;
      gap: 2.2rem;
      list-style: none;
    }

    .nav-link {
      font-size: 0.9rem;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.88);
      text-decoration: none;
      padding: 0.4rem 0;
      position: relative;
      transition: color var(--transition-fast);

      &:hover {
        color: var(--color-accent-gold);
      }

      &::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 0;
        width: 0;
        height: 2px;
        background-color: var(--color-accent-gold);
        border-radius: var(--radius-full);
        transition: width var(--transition-fast);
      }

      &:hover::after {
        width: 100%;
      }
    }

    /* Right Actions */
    .header-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .header-wa-cta {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
      color: #ffffff;
      font-weight: 700;
      font-size: 0.85rem;
      padding: 0.55rem 1.05rem;
      border-radius: var(--radius-md);
      box-shadow: 0 3px 12px rgba(37, 211, 102, 0.3);
      text-decoration: none;
      transition: transform var(--transition-normal), box-shadow var(--transition-normal);

      &:hover {
        transform: translateY(-1px);
        box-shadow: 0 5px 16px rgba(37, 211, 102, 0.45);
      }
    }

    .mobile-toggle-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      color: var(--color-white);
      border-radius: var(--radius-sm);

      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }

      @media (min-width: 860px) {
        display: none;
      }
    }

    /* Mobile Drawer */
    .mobile-overlay {
      position: fixed;
      inset: 0;
      background-color: rgba(3, 27, 54, 0.7);
      backdrop-filter: blur(3px);
      z-index: 1001;
    }

    .mobile-drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 82%;
      max-width: 320px;
      background-color: var(--color-primary-dark);
      color: var(--color-white);
      z-index: 1002;
      display: flex;
      flex-direction: column;
      padding: 1.25rem 1.5rem;
      border-left: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: var(--shadow-lg);
      animation: slideInRight 0.25s ease-out;
    }

    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 1.1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      margin-bottom: 1.25rem;
    }

    .close-btn {
      color: var(--color-white);
      padding: 0.35rem;

      &:hover {
        color: var(--color-accent-gold);
      }
    }

    .mobile-menu-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .mobile-link {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 0.85rem;
      color: rgba(255, 255, 255, 0.9);
      font-size: 0.95rem;
      font-weight: 600;
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: background-color var(--transition-fast);

      app-icon {
        color: var(--color-accent-gold);
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.08);
        color: var(--color-accent-gold);
      }
    }

    .drawer-footer {
      margin-top: auto;
      padding-top: 1.25rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .mobile-wa-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
      color: #ffffff;
      font-weight: 700;
      font-size: 0.875rem;
      padding: 0.8rem;
      border-radius: var(--radius-md);
      text-decoration: none;
      box-shadow: 0 4px 14px rgba(37, 211, 102, 0.35);
    }

    @keyframes slideInRight {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
  `]
})
export class HeaderComponent {
  private waService = inject(WhatsappService);

  readonly business = BUSINESS_CONFIG;
  isScrolled = signal<boolean>(false);
  isMobileMenuOpen = signal<boolean>(false);

  get waLink(): string {
    return this.waService.getLink('Olá! Vim pelo site do Armazém TC e gostaria de consultar um produto.');
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}
