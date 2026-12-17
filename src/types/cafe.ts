export type Language = 'en' | 'am';

export interface LocalizedText {
  en: string;
  am: string;
}

export type CategoryId = 'all' | 'coffee' | 'cold-drinks' | 'tea' | 'food-bakery' | 'seasonal';

export type MenuCategoryId = Exclude<CategoryId, 'all'>;

export type DietaryTag =
  | 'vegan'
  | 'vegetarian'
  | 'dairy-free'
  | 'contains-dairy'
  | 'contains-nuts'
  | 'contains-gluten'
  | 'plant-milk-option';

export type ServingTemp = 'hot' | 'iced' | 'hot-or-iced' | 'fresh';

export interface MenuCategory {
  id: MenuCategoryId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  subtitle: LocalizedText;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  /** Sample editable price in Ethiopian Birr (ETB). */
  priceEtb: number;
  image: string;
  available: boolean;
  popular?: boolean;
  featuredSeasonal?: boolean;
  servingTemp: ServingTemp;
  servingSize: LocalizedText;
  tastingNotes: LocalizedText[];
  dietary: DietaryTag[];
  /** Single primary label surfaced quietly on the menu card. */
  cardNote?: DietaryTag;
}

export interface OpeningHourSchedule {
  id: string;
  /** 0 = Sunday ... 6 = Saturday */
  days: number[];
  dayLabel: LocalizedText;
  /** 24-hour format HH:MM for automated open/closed display */
  openTime: string;
  closeTime: string;
  displayHours: LocalizedText;
}

export interface OpeningStatus {
  isOpen: boolean;
  todayHours: LocalizedText;
  nextChangeLabel: LocalizedText;
}

export interface CoffeeOfTheWeek {
  name: LocalizedText;
  origin: LocalizedText;
  process: LocalizedText;
  elevation: LocalizedText;
  notes: LocalizedText[];
  description: LocalizedText;
  /** Position along the 0–100 roast spectrum (0 = Light, 50 = Medium, 100 = Dark). */
  roastPosition: number;
  roastLevel: LocalizedText;
  acidity: LocalizedText;
  body: LocalizedText;
  brewMethods: LocalizedText;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  featuredInStrip?: boolean;
}
