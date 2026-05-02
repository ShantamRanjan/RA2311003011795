import { NextRequest, NextResponse } from "next/server";
import { Log } from "@/middleware/logger";
import type { Level, FrontendPackage } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { stack, level, pkg, message } = await req.json();
    await Log(stack ?? "frontend", level as Level, pkg as FrontendPackage, message);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
