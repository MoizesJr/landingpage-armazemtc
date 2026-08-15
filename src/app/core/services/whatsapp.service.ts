import { Injectable } from '@angular/core';
import { BUSINESS_CONFIG } from '../config/business.config';
import { Product, ProductCategory } from '../models/catalog.model';

@Injectable({
  providedIn: 'root'
})
export class WhatsappService {
  private readonly baseUrl = 'https://wa.me';

  /**
   * Generates a direct WhatsApp link with a custom text message
   */
  getLink(customText?: string): string {
    const text = customText || BUSINESS_CONFIG.whatsappMessage;
    const encodedText = encodeURIComponent(text);
    return `${this.baseUrl}/${BUSINESS_CONFIG.whatsappNumber}?text=${encodedText}`;
  }

  /**
   * Builds a WhatsApp link for inquiring about a specific product
   */
  getProductInquiryLink(product: Product): string {
    const message = `Olá, Armazém TC! Vi no site o produto *${product.name}* (Categoria: ${product.categoryName}) e gostaria de saber se está disponível e o valor.`;
    return this.getLink(message);
  }

  /**
   * Builds a WhatsApp link for inquiring about a category
   */
  getCategoryInquiryLink(category: ProductCategory): string {
    const message = `Olá, Armazém TC! Gostaria de consultar os produtos e modelos disponíveis na categoria *${category.name}*.`;
    return this.getLink(message);
  }

  /**
   * Builds a WhatsApp link from a custom search inquiry
   */
  getSearchInquiryLink(searchTerm: string): string {
    const message = `Olá, Armazém TC! Estou procurando por: *"${searchTerm}"*. Vocês possuem esse item ou similar em estoque?`;
    return this.getLink(message);
  }

  /**
   * Builds a formatted quote request message
   */
  getQuoteRequestLink(name: string, productOrDetails: string, category?: string): string {
    let message = `Olá, Armazém TC! Gostaria de solicitar um orçamento:\n\n`;
    if (name.trim()) {
      message += `👤 *Nome:* ${name.trim()}\n`;
    }
    if (category) {
      message += `📂 *Categoria:* ${category}\n`;
    }
    message += `📦 *Produto/Necessidade:* ${productOrDetails.trim()}\n\n`;
    message += `Aguardando o retorno com valores e disponibilidade. Obrigado!`;

    return this.getLink(message);
  }

  /**
   * Opens the WhatsApp link in a new tab
   */
  openWhatsapp(customText?: string): void {
    const link = this.getLink(customText);
    window.open(link, '_blank', 'noopener,noreferrer');
  }
}
