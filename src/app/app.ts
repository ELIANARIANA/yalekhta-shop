import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppLang, LanguageService } from './services/language';
import { ThemeService } from './services/theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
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
