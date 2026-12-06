import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, signal, computed, effect, inject } from '@angular/core';

export type AppLang = 'de' | 'en' | 'ar';

/** Must match the key and values read by the inline script in src/index.html. */
const STORAGE_KEY = 'lang';
const DEFAULT_LANG: AppLang = 'de';

const TRANSLATIONS: Record<AppLang, Record<string, string>> = {
  de: {
    subtitle: 'Assyrische Kunst & Hochzeits-Accessoires',
    searchPlaceholder: 'Nach Yalekhta, Tanztuch, Farbe suchen...',
    searchLabel: 'Produkte durchsuchen',
    all: 'Alle',
    highlight: 'Aktuelles Highlight',
    shipping: 'Versand aus Deutschland weltweit',
    inquire: 'Per DM anfragen',
    chooseLanguage: 'Sprache wählen',
    darkMode: 'Dunkelmodus',
  },
  en: {
    subtitle: 'Assyrian Art & Wedding Accessories',
    searchPlaceholder: 'Search Yalekhta, dance scarf, color...',
    searchLabel: 'Search products',
    all: 'All',
    highlight: 'Current highlight',
    shipping: 'Worldwide shipping from Germany',
    inquire: 'Inquire via DM',
    chooseLanguage: 'Choose language',
    darkMode: 'Dark mode',
  },
  ar: {
    subtitle: 'فن آشوري وإكسسوارات الأعراس',
    searchPlaceholder: 'ابحث عن يالخثا، منديل رقص، لون...',
    searchLabel: 'ابحث في المنتجات',
    all: 'الكل',
    highlight: 'المنتج المميز حالياً',
    shipping: 'شحن لجميع أنحاء العالم من ألمانيا',
    inquire: 'استفسر عبر الرسائل',
    chooseLanguage: 'اختر اللغة',
    darkMode: 'الوضع الداكن',
  },
};

function isAppLang(value: unknown): value is AppLang {
  return value === 'de' || value === 'en' || value === 'ar';
}

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly currentLang = signal<AppLang>(this.getInitialLang());
  readonly texts = computed(() => TRANSLATIONS[this.currentLang()]);

  constructor() {
    effect(() => {
      const lang = this.currentLang();
      this.document.documentElement.lang = lang;
      this.document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    });
  }

  setLanguage(lang: AppLang): void {
    this.currentLang.set(lang);
    if (this.isBrowser) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Storage unavailable (e.g. private mode) – language still applies for this session.
      }
    }
  }

  private getInitialLang(): AppLang {
    if (!this.isBrowser) {
      return DEFAULT_LANG;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isAppLang(saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return DEFAULT_LANG;
  }
}
