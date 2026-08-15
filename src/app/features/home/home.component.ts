import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { HeroSectionComponent } from './sections/hero/hero.component';
import { FeaturedProductsSectionComponent } from './sections/featured-products/featured-products.component';
import { AboutSectionComponent } from './sections/about/about.component';
import { InstagramSectionComponent } from './sections/instagram/instagram.component';
import { LocationSectionComponent } from './sections/location/location.component';
import { ConversionCtaComponent } from './sections/conversion-cta/conversion-cta.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { WhatsappButtonComponent } from '../../shared/components/whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroSectionComponent,
    FeaturedProductsSectionComponent,
    AboutSectionComponent,
    InstagramSectionComponent,
    LocationSectionComponent,
    ConversionCtaComponent,
    FooterComponent,
    WhatsappButtonComponent
  ],
  template: `
    <app-header></app-header>
    <main>
      <app-hero></app-hero>
      <app-featured-products></app-featured-products>
      <app-about></app-about>
      <app-instagram></app-instagram>
      <app-location></app-location>
      <app-conversion-cta></app-conversion-cta>
    </main>
    <app-footer></app-footer>
    <app-whatsapp-button mode="floating"></app-whatsapp-button>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      min-height: 100vh;
    }
  `]
})
export class HomeComponent {}
