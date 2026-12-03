"use client";

import { getPickupDiscountPercent } from "@/lib/fulfillment";

/** Flat pickup discount percent for UI labels. */
export function usePickupDiscountPercent(): number {
  return getPickupDiscountPercent();
}
