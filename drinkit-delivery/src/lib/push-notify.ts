import { ORDER_STATUS_LABELS } from "@/lib/order-status";
import { findPushTokensByPhone } from "@/lib/push-devices-store";
import type { OrderRecord, OrderStatus } from "@/types/user";

const EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";

function statusBody(status: OrderStatus, order: OrderRecord): string {
  const label = ORDER_STATUS_LABELS[status];
  switch (status) {
    case "preparing":
      return `Заказ принят · готовим к самовывозу`;
    case "on_the_way":
      return `Заказ готов к выдаче · можно забирать`;
    case "delivered":
      return `Заказ выдан · приятного аппетита!`;
    case "cancelled":
      return `Заказ отменён`;
    default:
      return label;
  }
}

export async function notifyCustomerOrderStatus(
  order: OrderRecord,
): Promise<void> {
  const tokens = await findPushTokensByPhone(order.phone);
  if (tokens.length === 0) return;

  const title = "МАРУ";
  const body = statusBody(order.status, order);
  const messages = tokens.map((to) => ({
    to,
    sound: "default" as const,
    title,
    body,
    data: {
      orderId: order.id,
      status: order.status,
      url: "/account",
    },
  }));

  try {
    const res = await fetch(EXPO_PUSH_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-Encoding": "gzip, deflate",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(messages),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[push] Expo push failed", res.status, text.slice(0, 300));
    }
  } catch (error) {
    console.error(
      "[push] Expo push error",
      error instanceof Error ? error.message : error,
    );
  }
}
