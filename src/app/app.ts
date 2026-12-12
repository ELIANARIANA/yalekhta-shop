import { Component, inject, isDevMode } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Logo } from './logo/logo';
import { StylePreview } from './style-preview/style-preview';
import { AppLang, LanguageService } from './services/language';
import { ThemeService } from './services/theme';
import { INSTAGRAM_URL } from './shop-info';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Logo, StylePreview],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  langService = inject(LanguageService);
  themeService = inject(ThemeService);
  protected readonly instagramUrl = INSTAGRAM_URL;
  protected readonly year = new Date().getFullYear();
  /** TEMPORARY: design style switch, never shown in production builds. */
  protected readonly devMode = isDevMode();

  switchLang(lang: AppLang): void {
    this.langService.setLanguage(lang);
  }
}
