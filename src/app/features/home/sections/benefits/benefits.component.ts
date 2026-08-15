import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [CommonModule, SectionTitleComponent, IconComponent],
  template: `
    <section id="diferenciais" class="benefits-section">
      <div class="container">
        <app-section-title
          tagline="Por Que Escolher o Armazém TC"
          title="Variedade, Confiança e Atendimento Ágil"
          subtitle="Trabalhamos diariamente para oferecer aos nossos clientes a melhor experiência em compra de materiais e utilidades."
          align="center"
        ></app-section-title>

        <div class="benefits-grid">
          <div class="benefit-card">
            <div class="benefit-icon-box">
              <app-icon name="whatsapp" [size]="32"></app-icon>
            </div>
            <h3>Atendimento Rápido no WhatsApp</h3>
            <p>Esqueça filas e burocracia. Tire suas dúvidas, consulte a disponibilidade de itens e solicite seu orçamento direto pelo celular.</p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon-box">
              <app-icon name="shield" [size]="32"></app-icon>
            </div>
            <h3>Variedade & Pronta Entrega</h3>
            <p>Trabalhamos com marcas reconhecidas no mercado e mantemos nosso estoque sempre renovado para você não ficar na mão.</p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon-box">
              <app-icon name="star" [size]="32"></app-icon>
            </div>
            <h3>Preço Competitivo & Transparência</h3>
            <p>Garantimos condições especiais e valores justos em toda a linha de ferragens, materiais elétricos e utilidades domésticas.</p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon-box">
              <app-icon name="building" [size]="32"></app-icon>
            </div>
            <h3>Loja Física Organizada & Confiável</h3>
            <p>Empresa estruturada e de portas abertas. Venha nos visitar em nosso endereço oficial ou receba seu pedido na sua casa ou obra.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .benefits-section {
      padding: 4.5rem 0;
      background-color: var(--color-bg-light);
    }

    .benefits-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.75rem;

      @media (min-width: 640px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (min-width: 1024px) {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .benefit-card {
      background-color: var(--color-white);
      border-radius: var(--radius-lg);
      padding: 2rem 1.5rem;
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      transition: all var(--transition-normal);

      &:hover {
        transform: translateY(-5px);
        box-shadow: var(--shadow-md);
        border-color: var(--color-accent-gold);

        .benefit-icon-box {
          background-color: var(--color-accent-gold);
          color: var(--color-primary-dark);
          transform: scale(1.08);
        }
      }
    }

    .benefit-icon-box {
      width: 64px;
      height: 64px;
      border-radius: var(--radius-md);
      background-color: var(--color-bg-light);
      color: var(--color-primary-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.25rem;
      transition: all var(--transition-fast);
    }

    .benefit-card h3 {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--color-primary-dark);
      margin-bottom: 0.6rem;
    }

    .benefit-card p {
      font-size: 0.875rem;
      color: var(--color-text-muted);
      line-height: 1.5;
    }
  `]
})
export class BenefitsSectionComponent {}
