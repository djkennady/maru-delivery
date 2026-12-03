import { describe, expect, it } from "vitest";
import {
  getPickupDiscount,
  getPickupDiscountForLines,
  getPickupDiscountPercent,
  getPickupDiscountRate,
  isExcludedFromPickupDiscount,
  PICKUP_DISCOUNT_RATE,
} from "@/lib/fulfillment";

describe("pickup discount", () => {
  it("is always 10%", () => {
    expect(getPickupDiscountRate()).toBe(PICKUP_DISCOUNT_RATE);
    expect(getPickupDiscountPercent()).toBe(10);
    expect(getPickupDiscount(1000)).toBe(100);
  });

  it("excludes breakfast and business lunch from pickup discount", () => {
    expect(isExcludedFromPickupDiscount("breakfast")).toBe(true);
    expect(isExcludedFromPickupDiscount("business-lunch")).toBe(true);
    expect(isExcludedFromPickupDiscount("coffee")).toBe(false);

    expect(
      getPickupDiscountForLines([
        { unitPrice: 590, quantity: 1, categoryId: "breakfast" },
        { unitPrice: 690, quantity: 1, categoryId: "business-lunch" },
        { unitPrice: 230, quantity: 1, categoryId: "coffee" },
      ]),
    ).toBe(23);
    expect(
      getPickupDiscountForLines([
        { unitPrice: 590, quantity: 2, categoryId: "breakfast" },
      ]),
    ).toBe(0);
  });
});
