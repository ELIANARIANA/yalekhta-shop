import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isCategoryId } from '../models/product';
import { ProductCard } from '../product-card/product-card';
import { LanguageService } from '../services/language';
import { usePageMeta } from '../services/page-meta';
import { ProductService } from '../services/products';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink, ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  protected readonly lang = inject(LanguageService);
  protected readonly productService = inject(ProductService);

  /** Bound from the ?category= query parameter (withComponentInputBinding). */
  readonly category = input<string>();
  protected readonly query = signal('');

  protected readonly activeCategory = computed(() => {
    const c = this.category();
    return isCategoryId(c) ? c : null;
  });

  protected readonly filtered = computed(() => {
    const category = this.activeCategory();
    const q = this.query().trim().toLowerCase();
    return this.productService.products().filter((p) => {
      if (category && p.category !== category) {
        return false;
      }
      if (!q) {
        return true;
      }
      // Search every language, so "dance scarf" also finds the item while the page is in German.
      const productCategory = this.productService.category(p.category);
      const haystack = [
        ...Object.values(p.name),
        ...Object.values(productCategory.name),
        ...Object.values(productCategory.subtitle ?? {}),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  });

  constructor() {
    usePageMeta(() => {
      const id = this.activeCategory();
      return {
        title: id
          ? this.lang.pick(this.productService.category(id).name)
          : this.lang.texts()['productsTitle'],
        description: this.lang.texts()['metaDescription'],
      };
    });
  }
}
