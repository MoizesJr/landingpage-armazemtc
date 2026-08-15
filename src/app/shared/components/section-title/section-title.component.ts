import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-title',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="section-title-container" [class.center]="align() === 'center'">
      @if (tagline()) {
        <span class="section-tagline">{{ tagline() }}</span>
      }
      <h2 class="section-heading">
        {{ title() }}
        <span class="title-underline"></span>
      </h2>
      @if (subtitle()) {
        <p class="section-subtitle">{{ subtitle() }}</p>
      }
    </div>
  `,
  styles: [`
    .section-title-container {
      margin-bottom: 2rem;
      max-width: 680px;

      &.center {
        margin-left: auto;
        margin-right: auto;
        text-align: center;

        .title-underline {
          margin-left: auto;
          margin-right: auto;
        }
      }
    }

    .section-tagline {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--color-accent-hover);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.4rem;
      background: rgba(255, 196, 0, 0.12);
      padding: 0.2rem 0.65rem;
      border-radius: var(--radius-full);
    }

    .section-heading {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--color-primary-dark);
      letter-spacing: -0.02em;
      position: relative;

      @media (min-width: 768px) {
        font-size: 2.1rem;
      }
    }

    .title-underline {
      display: block;
      width: 44px;
      height: 3px;
      background: linear-gradient(90deg, var(--color-accent-gold) 0%, var(--color-accent-yellow) 100%);
      border-radius: var(--radius-full);
      margin-top: 0.5rem;
    }

    .section-subtitle {
      font-size: 0.95rem;
      color: var(--color-text-muted);
      margin-top: 0.75rem;
      line-height: 1.55;
    }
  `]
})
export class SectionTitleComponent {
  title = input.required<string>();
  tagline = input<string>();
  subtitle = input<string>();
  align = input<'left' | 'center'>('center');
}
