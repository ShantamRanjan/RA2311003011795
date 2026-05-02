import { NextRequest, NextResponse } from "next/server";
import { fetchNotifications } from "@/lib/notifications";
import type { NotificationType } from "@/types";

const PAGE_SIZE = 10;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") ?? String(PAGE_SIZE), 10);
  const page = parseInt(searchParams.get("page") ?? "1", 10);
  const notification_type = (searchParams.get("notification_type") ?? "") as NotificationType | "";

  try {
    const notifications = await fetchNotifications({ limit, page, notification_type });
    const pages = Math.max(1, Math.ceil(notifications.length / PAGE_SIZE));
    return NextResponse.json({ notifications, pages });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
