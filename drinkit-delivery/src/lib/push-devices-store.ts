import { promises as fs } from "fs";
import path from "path";
import { dataFile } from "@/lib/data-file";
import { normalizeRuPhone } from "@/lib/phone";
import {
  getSupabaseServerClient,
  isSupabaseEnabled,
} from "@/lib/supabase-server";

export interface PushDevice {
  token: string;
  phone?: string;
  platform?: string;
  updatedAt: string;
}

const APP_STATE_TABLE = "app_state";
const PUSH_DEVICES_KEY = "push_devices";

function devicesFile(): string {
  return dataFile("push-devices.json");
}

async function ensureFileStore() {
  const dir = path.dirname(devicesFile());
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(devicesFile());
  } catch {
    await fs.writeFile(devicesFile(), "[]", "utf-8");
  }
}

async function readFileDevices(): Promise<PushDevice[]> {
  await ensureFileStore();
  const raw = await fs.readFile(devicesFile(), "utf-8");
  try {
    const parsed = JSON.parse(raw) as PushDevice[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeFileDevices(devices: PushDevice[]) {
  await ensureFileStore();
  await fs.writeFile(devicesFile(), JSON.stringify(devices, null, 2), "utf-8");
}

function normalizeToken(token: string): string {
  return token.trim();
}

function normalizeDevices(value: unknown): PushDevice[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const row = item as Record<string, unknown>;
      const token = typeof row.token === "string" ? row.token.trim() : "";
      if (!token) return null;
      const phone =
        typeof row.phone === "string" && row.phone.trim()
          ? normalizeRuPhone(row.phone)
          : undefined;
      return {
        token,
        phone: phone || undefined,
        platform:
          typeof row.platform === "string" ? row.platform.trim() : undefined,
        updatedAt:
          typeof row.updatedAt === "string"
            ? row.updatedAt
            : new Date().toISOString(),
      } satisfies PushDevice;
    })
    .filter((item): item is PushDevice => Boolean(item));
}

async function readDevicesFromSupabase(): Promise<PushDevice[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from(APP_STATE_TABLE)
    .select("value")
    .eq("key", PUSH_DEVICES_KEY)
    .maybeSingle();

  if (error) {
    throw new Error(`Supabase push devices read failed: ${error.message}`);
  }

  return normalizeDevices((data as { value?: unknown } | null)?.value);
}

async function writeDevicesToSupabase(devices: PushDevice[]) {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    throw new Error("Supabase client unavailable for push devices write");
  }

  const { error } = await supabase.from(APP_STATE_TABLE).upsert(
    {
      key: PUSH_DEVICES_KEY,
      value: devices,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "key" },
  );

  if (error) {
    throw new Error(`Supabase push devices write failed: ${error.message}`);
  }
}

async function readAllDevices(): Promise<PushDevice[]> {
  if (isSupabaseEnabled()) {
    return readDevicesFromSupabase();
  }
  return readFileDevices();
}

async function writeAllDevices(devices: PushDevice[]) {
  if (isSupabaseEnabled()) {
    await writeDevicesToSupabase(devices);
    return;
  }
  await writeFileDevices(devices);
}

export async function upsertPushDevice(input: {
  token: string;
  phone?: string;
  platform?: string;
}): Promise<PushDevice> {
  const token = normalizeToken(input.token);
  if (!token) {
    throw new Error("Push token required");
  }

  const phone = input.phone?.trim()
    ? normalizeRuPhone(input.phone)
    : undefined;
  const updatedAt = new Date().toISOString();
  const device: PushDevice = {
    token,
    phone: phone || undefined,
    platform: input.platform?.trim() || undefined,
    updatedAt,
  };

  const devices = await readAllDevices();
  const index = devices.findIndex((item) => item.token === token);
  if (index === -1) {
    devices.push(device);
  } else {
    devices[index] = {
      ...devices[index],
      ...device,
      phone: phone || devices[index].phone,
    };
  }
  await writeAllDevices(devices);
  return device;
}

export async function findPushTokensByPhone(phone: string): Promise<string[]> {
  const normalized = normalizeRuPhone(phone);
  if (!normalized) return [];

  const devices = await readAllDevices();
  return devices
    .filter((device) => device.phone === normalized)
    .map((device) => device.token);
}
