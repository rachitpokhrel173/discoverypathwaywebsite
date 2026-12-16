// Simple in-memory rate limiting (per server instance). Good enough to stop a form
// being spammed from one address; swap for a durable store if traffic grows.
const logs = new Map<string, number[]>();

/** Returns true if this key has already made `max` requests within `windowMs`; otherwise records one. */
export function rateLimited(key: string, max = 3, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (logs.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    logs.set(key, recent);
    return true;
  }
  recent.push(now);
  logs.set(key, recent);
  return false;
}
