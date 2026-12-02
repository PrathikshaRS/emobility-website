import type { NextRequest } from "next/server";

const buckets = new Map<string, number[]>();

export function isRateLimited(
  req: NextRequest,
  keyPrefix: string,
  maxRequests = 5,
  windowMs = 60_000
): boolean {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  const key = `${keyPrefix}:${ip}`;
  const now = Date.now();

  const recent = (buckets.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequests) {
    buckets.set(key, recent);
    return true;
  }

  recent.push(now);
  buckets.set(key, recent);
  return false;
}