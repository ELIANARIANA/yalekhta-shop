import { Localized } from '../services/language';

export type CategoryId = 'yalekhta' | 'kopalla' | 'kliele';

export interface Category {
  id: CategoryId;
  /** The Assyrian name, the same in every language. */
  name: Localized;
  /** Optional translation shown small under the name, and found by search. */
  subtitle?: Localized;
}

export interface Product {
  /** URL-friendly unique id, used in /products/:slug. */
  slug: string;
  category: CategoryId;
  name: Localized;
  description: Localized;
  /** Price in euros, or null for "price on request". */
  price: number | null;
  /** Image paths under public/, e.g. '/products/yalekhta-blue-gold-1.jpg'. Empty = placeholder. */
  images: string[];
  /** Shown on the home page. */
  featured: boolean;
}

/**
 * Assyrian product names stay the same in every language. "Tanztuch" is not a separate
 * category: it is the German word for a Yalekhta, so it is the Yalekhta subtitle.
 */
export const CATEGORIES: readonly Category[] = [
  {
    id: 'yalekhta',
    name: { de: 'Yalekhta', en: 'Yalekhta', ar: 'يالخثا' },
    subtitle: { de: 'Tanztuch', en: 'Dance scarf', ar: 'منديل الرقص' },
  },
  {
    id: 'kopalla',
    name: { de: 'Kopalla', en: 'Kopalla', ar: 'كوبالا' },
    subtitle: { de: 'Tanzstab', en: 'Dance stick', ar: 'عصا الرقص' },
  },
  {
    id: 'kliele',
    name: { de: 'Kliele', en: 'Kliele', ar: 'كليلي' },
    subtitle: { de: 'Hochzeitskrönung', en: 'Wedding crowning', ar: 'إكليل الزفاف' },
  },
];

export function isCategoryId(value: unknown): value is CategoryId {
  return CATEGORIES.some((c) => c.id === value);
}
