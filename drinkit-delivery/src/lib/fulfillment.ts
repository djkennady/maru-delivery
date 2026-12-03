import { BREAKFAST_CATEGORY_ID } from "@/lib/breakfast-hours";
import { BUSINESS_LUNCH_CATEGORY_ID } from "@/lib/business-lunch-hours";

/** Pickup-only mode until delivery and the new bonus program are ready. */
export const FULFILLMENT_MODE = "pickup" as const;
export const SHOW_LOYALTY_BONUSES = false;

/** Flat pickup discount (no happy-hour bump). */
export const PICKUP_DISCOUNT_RATE = 0.1;

/** Breakfast and business lunch are full price — no pickup discount. */
export function isExcludedFromPickupDiscount(
  categoryId: string | undefined,
): boolean {
  return (
    categoryId === BREAKFAST_CATEGORY_ID ||
    categoryId === BUSINESS_LUNCH_CATEGORY_ID
  );
}

export function getPickupDiscountRate(): number {
  return PICKUP_DISCOUNT_RATE;
}

/** Whole percent for UI labels. */
export function getPickupDiscountPercent(): number {
  return Math.round(PICKUP_DISCOUNT_RATE * 100);
}

export function getPickupDiscountLabel(): string {
  return `Скидка ${getPickupDiscountPercent()}% за самовывоз`;
}

export function getPickupDiscount(subtotal: number): number {
  const value = Number.isFinite(subtotal) ? subtotal : 0;
  return Math.round(value * PICKUP_DISCOUNT_RATE);
}

/** Discount only lines that are not breakfast / business lunch. */
export function getPickupDiscountForLines(
  lines: Array<{
    unitPrice: number;
    quantity: number;
    categoryId?: string;
  }>,
): number {
  const eligible = lines.reduce((sum, line) => {
    if (isExcludedFromPickupDiscount(line.categoryId)) return sum;
    const unit = Number.isFinite(line.unitPrice) ? line.unitPrice : 0;
    const qty = Number.isFinite(line.quantity) ? line.quantity : 0;
    return sum + unit * qty;
  }, 0);
  return getPickupDiscount(eligible);
}
