import { Component, computed, inject, input, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoViewer } from '../photo-viewer/photo-viewer';
import { ProductImage } from '../product-image/product-image';
import { LanguageService } from '../services/language';
import { usePageMeta } from '../services/page-meta';
import { ProductService } from '../services/products';
import { INSTAGRAM_URL } from '../shop-info';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, ProductImage, PhotoViewer],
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

  /** The large photo shown in the full-screen viewer. */
  protected readonly viewerSrc = signal<string | undefined>(undefined);
  private readonly viewer = viewChild(PhotoViewer);

  constructor() {
    usePageMeta(() => {
      const p = this.product();
      return p
        ? { title: this.lang.pick(p.name), description: this.lang.pick(p.description) }
        : {
            title: this.lang.texts()['notFound'],
            description: this.lang.texts()['metaDescription'],
          };
    });
  }

  protected openPhoto(src: string): void {
    this.viewerSrc.set(this.products.largeImage(src));
    this.viewer()?.open();
  }
}
