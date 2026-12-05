import { NextResponse } from "next/server";
import { isValidRuPhone } from "@/lib/phone";
import { upsertPushDevice } from "@/lib/push-devices-store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      token?: unknown;
      phone?: unknown;
      platform?: unknown;
    };

    const token = typeof body.token === "string" ? body.token.trim() : "";
    if (!token || token.length < 20) {
      return NextResponse.json({ error: "Invalid token" }, { status: 400 });
    }

    const phoneRaw = typeof body.phone === "string" ? body.phone.trim() : "";
    if (phoneRaw && !isValidRuPhone(phoneRaw)) {
      return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
    }

    const platform =
      typeof body.platform === "string" ? body.platform.trim() : undefined;

    const device = await upsertPushDevice({
      token,
      phone: phoneRaw || undefined,
      platform,
    });

    return NextResponse.json({ ok: true, device: { token: device.token } });
  } catch (error) {
    console.error(
      "[push/register]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Не удалось сохранить токен",
      },
      { status: 500 },
    );
  }
}
