/**
 * Drink photos for pickup products — only dedicated frames.
 * No stock / sibling sharing: missing SKUs stay empty so gaps are visible.
 *
 * - Numbered `/hall-menu/drinks/NNNN.webp` — Yandex hall catalog pairs
 * - Named `/hall-menu/drinks/*.webp` — owner studio singles
 */

export type DrinkPhotoPair = {
  productId: string;
  hallName: string;
  primary: string;
  alt: string;
  diskFiles: [string, string];
};

const drinks = (id: string) => `/hall-menu/drinks/${id}.webp`;
const studio = (id: string) => `/hall-menu/drinks/${id}.webp`;

const DRINK_CATEGORIES = new Set(["coffee", "drinks"]);

export function isDrinkCategoryId(categoryId: string): boolean {
  return DRINK_CATEGORIES.has(categoryId);
}

/**
 * One primary product per Yandex pair. Beige studio table is the card frame;
 * white sweep is the alt angle. Do not map siblings onto the same files.
 */
export const DRINK_PHOTO_PAIRS: DrinkPhotoPair[] = [
  {
    productId: "iced-latte",
    hallName: "Айс-латте",
    primary: drinks("0127"),
    alt: drinks("0126"),
    diskFiles: ["0126.jpg", "0127.jpg"],
  },
  {
    productId: "espresso-tonic",
    hallName: "Эспрессо-тоник",
    primary: drinks("0146"),
    alt: drinks("0147"),
    diskFiles: ["0146.jpg", "0147.jpg"],
  },
  {
    productId: "mors",
    hallName: "Морс",
    primary: drinks("0164"),
    alt: drinks("0165"),
    diskFiles: ["0164.jpg", "0165.jpg"],
  },
];

/** Single studio shots (owner-provided) without a numbered Yandex pair. */
export const STUDIO_DRINK_PHOTOS: { productId: string; hallName: string; path: string }[] = [
  { productId: "americano", hallName: "Американо", path: studio("americano") },
  { productId: "espresso", hallName: "Эспрессо", path: studio("espresso") },
  { productId: "cappuccino", hallName: "Капучино", path: studio("cappuccino") },
  { productId: "latte", hallName: "Латте", path: studio("latte") },
  { productId: "flat-white", hallName: "Флэт уайт", path: studio("flat-white") },
  { productId: "filter-coffee", hallName: "Фильтр-кофе", path: studio("filter-coffee") },
  { productId: "bumble", hallName: "Бамбл-кофе", path: studio("bumble") },
];

export const DRINK_PHOTO_BY_PRODUCT_ID: Record<string, string> = {
  ...Object.fromEntries(STUDIO_DRINK_PHOTOS.map((item) => [item.productId, item.path])),
  ...Object.fromEntries(DRINK_PHOTO_PAIRS.map((pair) => [pair.productId, pair.primary])),
};

export function catalogDrinkImageUrl(productId: string): string | undefined {
  return DRINK_PHOTO_BY_PRODUCT_ID[productId];
}

export function hasCatalogDrinkPhoto(productId: string): boolean {
  return Boolean(DRINK_PHOTO_BY_PRODUCT_ID[productId]);
}
