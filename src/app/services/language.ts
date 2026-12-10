import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, signal, computed, effect, inject } from '@angular/core';

export type AppLang = 'de' | 'en' | 'ar';

/** Must match the key and values read by the inline script in src/index.html. */
const STORAGE_KEY = 'lang';
const DEFAULT_LANG: AppLang = 'de';

/** A text in every supported language, e.g. a product name or description. */
export type Localized = Record<AppLang, string>;

const TRANSLATIONS: Record<AppLang, Record<string, string>> = {
  de: {
    subtitle: 'Assyrische Kunst & Hochzeits-Accessoires',
    heroText: 'Von Hand gefertigt – mit Liebe zur assyrischen Tradition.',
    searchPlaceholder: 'Nach Yalekhta, Tanztuch, Farbe suchen...',
    searchLabel: 'Produkte durchsuchen',
    all: 'Alle',
    shipping: 'Versand aus Deutschland weltweit',
    inquire: 'Per DM anfragen',
    chooseLanguage: 'Sprache wählen',
    darkMode: 'Dunkelmodus',
    mainNav: 'Hauptnavigation',
    navHome: 'Start',
    navProducts: 'Produkte',
    categories: 'Kategorien',
    featured: 'Ausgewählte Stücke',
    viewAll: 'Alle Produkte ansehen',
    productsTitle: 'Unsere Produkte',
    filterLabel: 'Nach Kategorie filtern',
    noResults: 'Keine Produkte gefunden.',
    priceOnRequest: 'Preis auf Anfrage',
    handmade: 'Handgemacht',
    backToProducts: 'Zurück zu allen Produkten',
    notFound: 'Dieses Produkt wurde nicht gefunden.',
  },
  en: {
    subtitle: 'Assyrian Art & Wedding Accessories',
    heroText: 'Made by hand – with love for Assyrian tradition.',
    searchPlaceholder: 'Search Yalekhta, dance scarf, color...',
    searchLabel: 'Search products',
    all: 'All',
    shipping: 'Worldwide shipping from Germany',
    inquire: 'Inquire via DM',
    chooseLanguage: 'Choose language',
    darkMode: 'Dark mode',
    mainNav: 'Main navigation',
    navHome: 'Home',
    navProducts: 'Products',
    categories: 'Categories',
    featured: 'Featured pieces',
    viewAll: 'View all products',
    productsTitle: 'Our products',
    filterLabel: 'Filter by category',
    noResults: 'No products found.',
    priceOnRequest: 'Price on request',
    handmade: 'Handmade',
    backToProducts: 'Back to all products',
    notFound: 'This product could not be found.',
  },
  ar: {
    subtitle: 'فن آشوري وإكسسوارات الأعراس',
    heroText: 'مصنوعة يدوياً – بحبٍّ للتقاليد الآشورية.',
    searchPlaceholder: 'ابحث عن يالخثا، منديل رقص، لون...',
    searchLabel: 'ابحث في المنتجات',
    all: 'الكل',
    shipping: 'شحن لجميع أنحاء العالم من ألمانيا',
    inquire: 'استفسر عبر الرسائل',
    chooseLanguage: 'اختر اللغة',
    darkMode: 'الوضع الداكن',
    mainNav: 'التنقل الرئيسي',
    navHome: 'الرئيسية',
    navProducts: 'المنتجات',
    categories: 'الفئات',
    featured: 'قطع مختارة',
    viewAll: 'عرض جميع المنتجات',
    productsTitle: 'منتجاتنا',
    filterLabel: 'تصفية حسب الفئة',
    noResults: 'لم يتم العثور على منتجات.',
    priceOnRequest: 'السعر عند الطلب',
    handmade: 'صناعة يدوية',
    backToProducts: 'العودة إلى جميع المنتجات',
    notFound: 'لم يتم العثور على هذا المنتج.',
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

  /** The current language's version of a localized text. Reactive when used in templates. */
  pick(text: Localized): string {
    return text[this.currentLang()];
  }

  /** A price in euros for the current language, or "price on request" when there is none. */
  price(amount: number | null): string {
    if (amount === null) {
      return this.texts()['priceOnRequest'];
    }
    return new Intl.NumberFormat(this.currentLang(), { style: 'currency', currency: 'EUR' }).format(
      amount,
    );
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
