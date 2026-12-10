import { Product } from '../models/product';

/**
 * PLACEHOLDER SAMPLE PRODUCTS: replace with the real products (names, descriptions, photos).
 * Later this list moves to a headless CMS; only ProductService needs to change then.
 */
const SAMPLE_DESCRIPTION = {
  de: 'Beispieltext – hier steht später die Beschreibung: Farben, Material, Größe.',
  en: 'Sample text – the real description goes here: colors, material, size.',
  ar: 'نص تجريبي – هنا يأتي الوصف الحقيقي: الألوان، المادة، المقاس.',
};

export const PRODUCTS: readonly Product[] = [
  {
    slug: 'yalekhta-blue-gold',
    category: 'yalekhta',
    name: { de: 'Yalekhta Blau-Gold', en: 'Yalekhta Blue & Gold', ar: 'يالخثا أزرق وذهبي' },
    description: SAMPLE_DESCRIPTION,
    price: null,
    images: [],
    featured: true,
  },
  {
    slug: 'yalekhta-red-white',
    category: 'yalekhta',
    name: { de: 'Yalekhta Rot-Weiß', en: 'Yalekhta Red & White', ar: 'يالخثا أحمر وأبيض' },
    description: SAMPLE_DESCRIPTION,
    price: null,
    images: [],
    featured: true,
  },
  {
    slug: 'tanztuch-assyrian-colors',
    category: 'tanztuch',
    name: {
      de: 'Tanztuch in assyrischen Farben',
      en: 'Dance scarf in Assyrian colors',
      ar: 'منديل رقص بالألوان الآشورية',
    },
    description: SAMPLE_DESCRIPTION,
    price: null,
    images: [],
    featured: true,
  },
  {
    slug: 'tanztuch-silver',
    category: 'tanztuch',
    name: { de: 'Tanztuch Silber', en: 'Dance scarf Silver', ar: 'منديل رقص فضي' },
    description: SAMPLE_DESCRIPTION,
    price: null,
    images: [],
    featured: false,
  },
  {
    slug: 'kopalla-classic',
    category: 'kopalla',
    name: { de: 'Kopalla Klassisch', en: 'Kopalla Classic', ar: 'كوبالا كلاسيك' },
    description: SAMPLE_DESCRIPTION,
    price: null,
    images: [],
    featured: false,
  },
  {
    slug: 'kliele-gold',
    category: 'kliele',
    name: { de: 'Kliele Gold', en: 'Kliele Gold', ar: 'كليلي ذهبي' },
    description: SAMPLE_DESCRIPTION,
    price: null,
    images: [],
    featured: false,
  },
];
