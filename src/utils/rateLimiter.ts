export interface RateLimitCheck {
  allowed: boolean;
  retryAfterSeconds: number;
}

const DEFAULT_STORAGE_KEY = 'portfolio_contact_rate_limit_v1';

/**
 * Sliding-window client rate limiter backed by localStorage to deter form spam.
 */
export function checkRateLimit(
  storageKey = DEFAULT_STORAGE_KEY,
  maxAttempts = 3,
  windowMs = 10 * 60 * 1000,
  now = Date.now()
): RateLimitCheck {
  const timestamps = readTimestamps(storageKey).filter((ts) => now - ts < windowMs);

  if (timestamps.length >= maxAttempts) {
    const oldest = timestamps[0];
    const retryAfterMs = Math.max(1000, windowMs - (now - oldest));
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordRateLimitAttempt(
  storageKey = DEFAULT_STORAGE_KEY,
  windowMs = 10 * 60 * 1000,
  now = Date.now()
): void {
  const timestamps = readTimestamps(storageKey).filter((ts) => now - ts < windowMs);
  timestamps.push(now);
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(timestamps));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function readTimestamps(storageKey: string): number[] {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is number => typeof item === 'number' && Number.isFinite(item));
  } catch {
    return [];
  }
}
