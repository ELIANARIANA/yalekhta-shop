import { Localized } from '../services/language';

export type CategoryId = 'yalekhta' | 'tanztuch' | 'kopalla' | 'kliele';

export interface Category {
  id: CategoryId;
  name: Localized;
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

/** Assyrian product names stay the same in every language; only Tanztuch is translated. */
export const CATEGORIES: readonly Category[] = [
  { id: 'yalekhta', name: { de: 'Yalekhta', en: 'Yalekhta', ar: 'يالخثا' } },
  { id: 'tanztuch', name: { de: 'Tanztuch', en: 'Dance scarf', ar: 'منديل الرقص' } },
  { id: 'kopalla', name: { de: 'Kopalla', en: 'Kopalla', ar: 'كوبالا' } },
  { id: 'kliele', name: { de: 'Kliele', en: 'Kliele', ar: 'كليلي' } },
];

export function isCategoryId(value: unknown): value is CategoryId {
  return CATEGORIES.some((c) => c.id === value);
}
