import { mkdtemp, rm } from "fs/promises";
import { tmpdir } from "os";
import path from "path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("push-devices-store", () => {
  let dataDir = "";

  beforeEach(async () => {
    dataDir = await mkdtemp(path.join(tmpdir(), "maru-push-"));
    process.env.MARU_DATA_DIR = dataDir;
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.NETLIFY;
    delete process.env.VERCEL;
    vi.resetModules();
  });

  afterEach(async () => {
    delete process.env.MARU_DATA_DIR;
    vi.resetModules();
    await rm(dataDir, { recursive: true, force: true });
  });

  it("upserts token and finds it by phone", async () => {
    const { upsertPushDevice, findPushTokensByPhone } = await import(
      "@/lib/push-devices-store"
    );

    await upsertPushDevice({
      token: "ExponentPushToken[abc]",
      phone: "89990001122",
      platform: "ios",
    });

    await expect(findPushTokensByPhone("+79990001122")).resolves.toEqual([
      "ExponentPushToken[abc]",
    ]);
  });
});
