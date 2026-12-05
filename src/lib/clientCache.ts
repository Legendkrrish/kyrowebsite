interface CacheEntry {
  data: unknown;
  time: number;
}

const cache = new Map<string, CacheEntry>();
const inflight = new Map<string, Promise<unknown>>();

/**
 * High-speed in-memory client cache with in-flight request deduplication.
 * Ensures multiple mounted components requesting the same endpoint share
 * a single HTTP request and subsequent route switches resolve in <0.1ms.
 */
export async function cachedFetch<T>(url: string, ttlMs = 120_000): Promise<T> {
  if (typeof window === 'undefined') {
    const res = await fetch(url);
    return res.json();
  }

  const now = Date.now();
  const cached = cache.get(url);
  if (cached && now - cached.time < ttlMs) {
    return cached.data as T;
  }

  const existingPromise = inflight.get(url);
  if (existingPromise) {
    return existingPromise as Promise<T>;
  }

  const requestPromise = fetch(url)
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      cache.set(url, { data, time: Date.now() });
      return data as T;
    })
    .finally(() => {
      inflight.delete(url);
    });

  inflight.set(url, requestPromise);
  return requestPromise;
}

export function invalidateClientCache(urlPattern?: string) {
  if (!urlPattern) {
    cache.clear();
  } else {
    for (const key of cache.keys()) {
      if (key.includes(urlPattern)) cache.delete(key);
    }
  }
}
