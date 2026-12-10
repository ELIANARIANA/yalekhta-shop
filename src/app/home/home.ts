import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../product-card/product-card';
import { ProductImage } from '../product-image/product-image';
import { LanguageService } from '../services/language';
import { ProductService } from '../services/products';
import { INSTAGRAM_URL } from '../shop-info';

@Component({
  imports: [RouterLink, ProductCard, ProductImage],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly lang = inject(LanguageService);
  protected readonly productService = inject(ProductService);
  protected readonly instagramUrl = INSTAGRAM_URL;

  // Brand name stays untranslated.
  protected readonly shopTitle = 'Yalekhta & Assyrian Crafts';
}
