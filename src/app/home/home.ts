import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../product-card/product-card';
import { ProductImage } from '../product-image/product-image';
import { Reveal } from '../reveal/reveal';
import { LanguageService } from '../services/language';
import { usePageMeta } from '../services/page-meta';
import { ProductService } from '../services/products';
import { INSTAGRAM_URL } from '../shop-info';

@Component({
  imports: [RouterLink, ProductCard, ProductImage, Reveal],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly lang = inject(LanguageService);
  protected readonly productService = inject(ProductService);
  protected readonly instagramUrl = INSTAGRAM_URL;

  /** Silent 14 s loop of the sister's work (cut from her Instagram video, see CLAUDE.md). */
  protected readonly heroVideo = '/videos/hero-yalekhta.mp4';

  /** Icons for the three "why us" items: handmade, shipping, personal advice. */
  protected readonly whyIcons = ['✦', '✈', '✉'];

  constructor() {
    usePageMeta(() => ({
      title: this.lang.texts()['subtitle'],
      description: this.lang.texts()['metaDescription'],
    }));
  }
}
