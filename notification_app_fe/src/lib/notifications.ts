import type { Notification, NotificationType } from "@/types";
import { Log } from "@/middleware/logger";

const API_BASE = "http://20.207.122.201/evaluation-service";

let cachedToken: string | null = null;

async function getToken(): Promise<string> {
  if (cachedToken) return cachedToken;
  const res = await fetch(`${API_BASE}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.AFFORD_EMAIL,
      name: process.env.AFFORD_NAME,
      rollNo: process.env.AFFORD_ROLL_NO,
      accessCode: process.env.AFFORD_ACCESS_CODE,
      clientID: process.env.AFFORD_CLIENT_ID,
      clientSecret: process.env.AFFORD_CLIENT_SECRET,
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    await Log("frontend", "fatal", "api", `Auth failed: ${res.status}`);
    throw new Error(`Auth failed: ${res.status}`);
  }
  const data = await res.json();
  cachedToken = data.access_token as string;
  return cachedToken;
}

export interface FetchNotificationsParams {
  limit?: number;
  page?: number;
  notification_type?: NotificationType | "";
}

export async function fetchNotifications(
  params: FetchNotificationsParams = {}
): Promise<Notification[]> {
  await Log("frontend", "info", "api", "Fetching notifications from evaluation service");

  const url = new URL(`${API_BASE}/notifications`);
  if (params.limit) url.searchParams.set("limit", String(params.limit));
  if (params.page) url.searchParams.set("page", String(params.page));
  if (params.notification_type) url.searchParams.set("notification_type", params.notification_type);

  const token = await getToken();

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (res.status === 401) {
    cachedToken = null;
    await Log("frontend", "warn", "api", "Token expired, retrying authentication");
    const freshToken = await getToken();
    const retry = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${freshToken}` },
      cache: "no-store",
    });
    if (!retry.ok) {
      await Log("frontend", "error", "api", `Notifications fetch failed: ${retry.status}`);
      throw new Error(`Fetch failed: ${retry.status}`);
    }
    const data = await retry.json();
    return data.notifications as Notification[];
  }

  if (!res.ok) {
    await Log("frontend", "error", "api", `Notifications fetch failed: ${res.status}`);
    throw new Error(`Fetch failed: ${res.status}`);
  }

  const data = await res.json();
  await Log("frontend", "debug", "api", `Fetched ${data.notifications?.length ?? 0} notifications`);
  return data.notifications as Notification[];
}
