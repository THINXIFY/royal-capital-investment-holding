/**
 * Fixed-window rate limiter held in process memory.
 *
 * Adequate for a single Node instance (local / self-hosted). On serverless or
 * multi-instance hosting each instance keeps its own window; swap this for a
 * shared store (e.g. Redis/Upstash) behind the same function before launch.
 */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_KEYS = 5000;

const hits = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  { max = MAX_PER_WINDOW, windowMs = WINDOW_MS } = {},
): { ok: boolean; retryAfterMs: number } {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    if (hits.size >= MAX_KEYS) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
      if (hits.size >= MAX_KEYS) hits.clear();
    }
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfterMs: 0 };
  }
  entry.count += 1;
  return entry.count > max
    ? { ok: false, retryAfterMs: entry.resetAt - now }
    : { ok: true, retryAfterMs: 0 };
}
