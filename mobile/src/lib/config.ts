import Constants from "expo-constants";

const extra = Constants.expoConfig?.extra ?? {};

export const SITE_URL = String(
  extra.siteUrl ?? "https://maru-delivery.netlify.app",
).replace(/\/$/, "");

export const API_URL = String(extra.apiUrl ?? SITE_URL).replace(/\/$/, "");

/** Pickup shop entry — skips the hall chooser. */
export const APP_START_PATH = "/order";

export const APP_START_URL = `${SITE_URL}${APP_START_PATH}`;

export function easProjectId(): string | undefined {
  return (
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId ??
    undefined
  );
}
