import { Component, inject } from '@angular/core';
import { Home } from './home/home';
import { AppLang, LanguageService } from './services/language';
import { ThemeService } from './services/theme';

@Component({
  selector: 'app-root',
  imports: [Home],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  langService = inject(LanguageService);
  themeService = inject(ThemeService);

  switchLang(lang: AppLang): void {
    this.langService.setLanguage(lang);
  }
}
