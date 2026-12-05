import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import type { OrderRecord } from "@/types/user";

vi.mock("@/lib/push-devices-store", () => ({
  findPushTokensByPhone: vi.fn(),
}));

import { findPushTokensByPhone } from "@/lib/push-devices-store";
import { notifyCustomerOrderStatus } from "@/lib/push-notify";

const order: OrderRecord = {
  id: "ord_1",
  createdAt: "2026-12-05T10:00:00.000Z",
  name: "Тест",
  phone: "+79990001122",
  address: "Самовывоз",
  items: [],
  subtotal: 500,
  deliveryFee: 0,
  total: 450,
  status: "on_the_way",
  paymentStatus: "paid",
  paymentMethod: "sbp",
  cardLast4: "0000",
  cardBrand: "SBP",
  paymentId: "pay_1",
};

describe("notifyCustomerOrderStatus", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("{}", { status: 200 })),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("skips when no devices are registered for the phone", async () => {
    vi.mocked(findPushTokensByPhone).mockResolvedValue([]);
    await notifyCustomerOrderStatus(order);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("sends Expo push for ready-for-pickup status", async () => {
    vi.mocked(findPushTokensByPhone).mockResolvedValue([
      "ExponentPushToken[test]",
    ]);
    await notifyCustomerOrderStatus(order);
    expect(fetch).toHaveBeenCalledTimes(1);
    const [, init] = vi.mocked(fetch).mock.calls[0];
    const payload = JSON.parse(String(init?.body)) as Array<{
      to: string;
      title: string;
      body: string;
      data: { status: string };
    }>;
    expect(payload[0].to).toBe("ExponentPushToken[test]");
    expect(payload[0].title).toBe("МАРУ");
    expect(payload[0].body).toMatch(/готов к выдаче/i);
    expect(payload[0].data.status).toBe("on_the_way");
  });
});
