import { Component, inject } from '@angular/core';
import { LanguageService } from '../services/language';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  langService = inject(LanguageService);

  // Brand and product names stay untranslated.
  shopTitle = 'Yalekhta & Assyrian Crafts';
  featuredItemName = 'Assyrian Wedding Yalekhta';

  /** Orders and questions go through Instagram DMs. */
  readonly instagramUrl = 'https://www.instagram.com/yalekhta.assyrian.wedding/';
}
