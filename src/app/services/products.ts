import { Injectable, computed, signal } from '@angular/core';
import { PRODUCTS } from '../data/products';
import { CATEGORIES, CategoryId, Product } from '../models/product';

/**
 * The single place pages get product data from. Today it reads the local PRODUCTS list;
 * when products move to a headless CMS, only this service changes.
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly all = signal<readonly Product[]>(PRODUCTS);

  readonly products = this.all.asReadonly();
  readonly featured = computed(() => this.all().filter((p) => p.featured));
  readonly categories = CATEGORIES;

  bySlug(slug: string): Product | undefined {
    return this.all().find((p) => p.slug === slug);
  }

  category(id: CategoryId) {
    return CATEGORIES.find((c) => c.id === id)!;
  }

  /** Photo for a category tile: the first image of its first product, if any. */
  coverImage(id: CategoryId): string | undefined {
    return this.all().find((p) => p.category === id && p.images.length)?.images[0];
  }

  /** Larger copy of a product photo for zooming ('x.webp' -> 'x-large.webp', see CLAUDE.md). */
  largeImage(src: string): string {
    return src.replace(/\.webp$/, '-large.webp');
  }
}
