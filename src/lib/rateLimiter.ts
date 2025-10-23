type RateLimitStore = {
  [key: string]: { count: number; last: number };
};

const store: RateLimitStore = {};

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (!store[key] || now - store[key].last > windowMs) {
    store[key] = { count: 1, last: now };
    return false;
  }
  store[key].count += 1;
  store[key].last = now;
  return store[key].count > limit;
}