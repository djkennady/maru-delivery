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

const TABLE = "push_devices";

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

  if (isSupabaseEnabled()) {
    const supabase = getSupabaseServerClient();
    if (!supabase) throw new Error("Supabase unavailable");

    const row: Record<string, unknown> = {
      token,
      platform: device.platform ?? null,
      updated_at: updatedAt,
    };
    if (phone) {
      row.phone = phone;
    }

    const { error } = await supabase.from(TABLE).upsert(row, {
      onConflict: "token",
    });
    if (error) {
      throw new Error(`Supabase push device upsert failed: ${error.message}`);
    }
    return device;
  }

  const devices = await readFileDevices();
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
  await writeFileDevices(devices);
  return device;
}

export async function findPushTokensByPhone(phone: string): Promise<string[]> {
  const normalized = normalizeRuPhone(phone);
  if (!normalized) return [];

  if (isSupabaseEnabled()) {
    const supabase = getSupabaseServerClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from(TABLE)
      .select("token")
      .eq("phone", normalized);

    if (error) {
      throw new Error(`Supabase push device read failed: ${error.message}`);
    }

    return (data ?? [])
      .map((row) => (typeof row.token === "string" ? row.token : ""))
      .filter(Boolean);
  }

  const devices = await readFileDevices();
  return devices
    .filter((device) => device.phone === normalized)
    .map((device) => device.token);
}
