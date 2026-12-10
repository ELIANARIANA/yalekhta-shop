import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductImage } from '../product-image/product-image';
import { LanguageService } from '../services/language';
import { ProductService } from '../services/products';
import { INSTAGRAM_URL } from '../shop-info';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, ProductImage],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  protected readonly lang = inject(LanguageService);
  private readonly products = inject(ProductService);
  protected readonly instagramUrl = INSTAGRAM_URL;

  /** Bound from the :slug route parameter (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly product = computed(() => this.products.bySlug(this.slug()));
  protected readonly category = computed(() => {
    const p = this.product();
    return p ? this.products.category(p.category) : undefined;
  });
}
