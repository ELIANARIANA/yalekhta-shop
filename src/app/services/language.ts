import { DOCUMENT } from '@angular/common';
import { Injectable, signal, computed, effect, inject } from '@angular/core';

export type AppLang = 'de' | 'en' | 'ar';

const TRANSLATIONS: Record<AppLang, Record<string, string>> = {
  de: {
    subtitle: 'Assyrische Kunst & Hochzeits-Accessoires',
    searchPlaceholder: 'Nach Yalekhta, Tanztuch, Farbe suchen...',
    all: 'Alle',
    shipping: 'Versand aus Deutschland weltweit',
    inquire: 'Per DM anfragen',
  },
  en: {
    subtitle: 'Assyrian Art & Wedding Accessories',
    searchPlaceholder: 'Search Yalekhta, dance scarf, color...',
    all: 'All',
    shipping: 'Worldwide shipping from Germany',
    inquire: 'Inquire via DM',
  },
  ar: {
    subtitle: 'فن آشوري وإكسسوارات الأعراس',
    searchPlaceholder: 'ابحث عن يالخثا، منديل رقص، لون...',
    all: 'الكل',
    shipping: 'شحن لجميع أنحاء العالم من ألمانيا',
    inquire: 'استفسر عبر الرسائل',
  },
};

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  currentLang = signal<AppLang>('de');
  texts = computed(() => TRANSLATIONS[this.currentLang()]);

  private readonly document = inject(DOCUMENT);

  constructor() {
    effect(() => {
      const lang = this.currentLang();
      this.document.documentElement.lang = lang;
      this.document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    });
  }

  setLanguage(lang: AppLang): void {
    this.currentLang.set(lang);
  }
}