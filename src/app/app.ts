import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Logo } from './logo/logo';
import { AppLang, LanguageService } from './services/language';
import { ThemeService } from './services/theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Logo],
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
