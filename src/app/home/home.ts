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
   
  shopTitle = 'Yalekhta & Assyrian Crafts';
  featuredItemName = 'Assyrian Wedding Yalekhta';
  shippingInfo = 'Versand aus Deutschland weltweit';
}
