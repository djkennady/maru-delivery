import { Platform } from "react-native";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { API_URL, easProjectId } from "@/lib/config";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function registerForPushNotificationsAsync(): Promise<
  string | null
> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("orders", {
      name: "Статусы заказов",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#3b82f6",
    });
  }

  if (!Device.isDevice) {
    console.warn("[push] Physical device required for remote push");
    return null;
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  let status = existing;
  if (existing !== "granted") {
    const requested = await Notifications.requestPermissionsAsync();
    status = requested.status;
  }
  if (status !== "granted") {
    return null;
  }

  const projectId = easProjectId();
  if (!projectId || projectId.startsWith("00000000")) {
    console.warn(
      "[push] Set a real EAS projectId in app.json (run `eas init`) before builds",
    );
  }

  try {
    const token = await Notifications.getExpoPushTokenAsync(
      projectId ? { projectId } : undefined,
    );
    return token.data;
  } catch (error) {
    console.warn("[push] getExpoPushTokenAsync failed", error);
    return null;
  }
}

export async function syncPushRegistration(input: {
  token: string;
  phone?: string;
}): Promise<void> {
  const body = {
    token: input.token,
    phone: input.phone?.trim() || undefined,
    platform: Platform.OS,
  };

  const res = await fetch(`${API_URL}/api/push/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error ?? `HTTP ${res.status}`);
  }
}
