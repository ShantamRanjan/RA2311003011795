import type { FrontendPackage, Level } from "@/types";

const API_BASE = "http://20.207.122.201/evaluation-service";

let cachedToken: string | null = null;

async function fetchToken(): Promise<string> {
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
  });
  if (!res.ok) throw new Error(`Auth failed: ${res.status}`);
  const data = await res.json();
  return data.access_token;
}

export async function Log(
  stack: "frontend" | "backend",
  level: Level,
  pkg: FrontendPackage,
  message: string
): Promise<void> {
  try {
    if (!cachedToken) {
      cachedToken = await fetchToken();
    }

    const post = () =>
      fetch(`${API_BASE}/logs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cachedToken}`,
        },
        body: JSON.stringify({ stack, level, package: pkg, message }),
      });

    let res = await post();

    if (res.status === 401) {
      cachedToken = await fetchToken();
      res = await post();
    }
  } catch (err) {
    console.error("[Logger] Failed to send log:", err);
  }
}
