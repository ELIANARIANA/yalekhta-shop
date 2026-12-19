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
    heroTitle: 'Handgemacht. Für deinen schönsten Tag.',
    discover: 'Kollektion entdecken',
    whyTitle: 'Mit Liebe gemacht',
    why1Title: 'Von Hand gefertigt',
    why1Text: 'Jedes Stück entsteht in Handarbeit – ein Unikat für deine Hochzeit.',
    why2Title: 'Weltweiter Versand',
    why2Text: 'Sorgfältig verpackt und aus Deutschland in alle Länder verschickt.',
    why3Title: 'Persönliche Beratung',
    why3Text: 'Fragen zu Farbe, Größe oder Wünschen? Schreib einfach eine DM.',
    followUs: 'Folge uns auf Instagram',
    rights: 'Alle Rechte vorbehalten.',
    subtitle: 'Assyrische Kunst & Hochzeits-Accessoires',
    heroText: 'Von Hand gefertigt – mit Liebe zur assyrischen Tradition.',
    searchPlaceholder: 'Nach Yalekhta, Tanztuch, Farbe suchen...',
    searchLabel: 'Produkte durchsuchen',
    all: 'Alle',
    shipping: 'Versand aus Deutschland weltweit',
    inquire: 'Per DM anfragen',
    chooseLanguage: 'Sprache wählen',
    darkMode: 'Dunkelmodus',
    enlargePhoto: 'Foto vergrößern',
    closePhoto: 'Schließen',
    zoomHint: 'Zum Zoomen tippen',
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
    metaDescription:
      'Handgemachte assyrische Yalekhta (Tanztücher), Kopalla und Kliele für deine Hochzeit. Versand aus Deutschland weltweit.',
  },
  en: {
    heroTitle: 'Handmade. For your most beautiful day.',
    discover: 'Discover the collection',
    whyTitle: 'Made with love',
    why1Title: 'Made by hand',
    why1Text: 'Every piece is handcrafted – a one-of-a-kind for your wedding.',
    why2Title: 'Worldwide shipping',
    why2Text: 'Carefully packed and shipped from Germany to every country.',
    why3Title: 'Personal advice',
    why3Text: 'Questions about color, size or special wishes? Just send a DM.',
    followUs: 'Follow us on Instagram',
    rights: 'All rights reserved.',
    subtitle: 'Assyrian Art & Wedding Accessories',
    heroText: 'Made by hand – with love for Assyrian tradition.',
    searchPlaceholder: 'Search Yalekhta, dance scarf, color...',
    searchLabel: 'Search products',
    all: 'All',
    shipping: 'Worldwide shipping from Germany',
    inquire: 'Inquire via DM',
    chooseLanguage: 'Choose language',
    darkMode: 'Dark mode',
    enlargePhoto: 'Enlarge photo',
    closePhoto: 'Close',
    zoomHint: 'Tap to zoom',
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
    metaDescription:
      'Handmade Assyrian Yalekhta (dance scarves), Kopalla and Kliele for your wedding. Worldwide shipping from Germany.',
  },
  ar: {
    heroTitle: 'مصنوعة يدوياً. ليومك الأجمل.',
    discover: 'اكتشف المجموعة',
    whyTitle: 'مصنوعة بحب',
    why1Title: 'صناعة يدوية',
    why1Text: 'كل قطعة مصنوعة يدوياً – قطعة فريدة لحفل زفافك.',
    why2Title: 'شحن لجميع أنحاء العالم',
    why2Text: 'تغليف بعناية وشحن من ألمانيا إلى جميع البلدان.',
    why3Title: 'استشارة شخصية',
    why3Text: 'أسئلة عن اللون أو المقاس أو طلبات خاصة؟ أرسل لنا رسالة.',
    followUs: 'تابعنا على إنستغرام',
    rights: 'جميع الحقوق محفوظة.',
    subtitle: 'فن آشوري وإكسسوارات الأعراس',
    heroText: 'مصنوعة يدوياً – بحبٍّ للتقاليد الآشورية.',
    searchPlaceholder: 'ابحث عن يالخثا، منديل رقص، لون...',
    searchLabel: 'ابحث في المنتجات',
    all: 'الكل',
    shipping: 'شحن لجميع أنحاء العالم من ألمانيا',
    inquire: 'استفسر عبر الرسائل',
    chooseLanguage: 'اختر اللغة',
    darkMode: 'الوضع الداكن',
    enlargePhoto: 'تكبير الصورة',
    closePhoto: 'إغلاق',
    zoomHint: 'انقر للتكبير',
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
    metaDescription:
      'يالخثا (مناديل رقص) وكوبالا وكليلي آشورية مصنوعة يدوياً لحفل زفافك. شحن لجميع أنحاء العالم من ألمانيا.',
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
