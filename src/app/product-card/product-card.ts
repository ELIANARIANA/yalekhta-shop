import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../models/product';
import { ProductImage } from '../product-image/product-image';
import { LanguageService } from '../services/language';
import { ProductService } from '../services/products';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, ProductImage],
  template: `
    <a [routerLink]="['/products', product().slug]">
      <app-product-image
        [src]="product().images[0]"
        [alt]="lang.pick(product().name)"
        [label]="lang.pick(category().name)"
      />
      <span class="category">{{ lang.pick(category().name) }}</span>
      <span class="name">{{ lang.pick(product().name) }}</span>
      <span class="price">{{ lang.price(product().price) }}</span>
    </a>
  `,
  styles: `
    a {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      color: inherit;
      text-decoration: none;
    }
    app-product-image {
      margin-bottom: 0.4rem;
      transition: transform 0.2s ease;
    }
    a:hover app-product-image {
      transform: scale(1.02);
    }
    .category {
      font-size: 0.75rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-muted);
    }
    .name {
      font-weight: 600;
    }
    .price {
      color: var(--color-accent);
      font-size: 0.9rem;
    }
    @media (prefers-reduced-motion: reduce) {
      app-product-image {
        transition: none;
      }
    }
  `,
})
export class ProductCard {
  protected readonly lang = inject(LanguageService);
  private readonly products = inject(ProductService);

  readonly product = input.required<Product>();
  protected readonly category = computed(() => this.products.category(this.product().category));
}
