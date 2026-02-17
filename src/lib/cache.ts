interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

class APICache {
  private cache = new Map<string, CacheEntry<any>>();
  private defaultDuration: number;

  constructor(defaultDuration: number = 5 * 60 * 1000) {
    this.defaultDuration = defaultDuration;
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() - entry.timestamp > this.defaultDuration) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  set<T>(key: string, data: T, duration?: number): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  clear(): void {
    this.cache.clear();
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  size(): number {
    return this.cache.size;
  }
}

export const apiCache = new APICache(5 * 60 * 1000);

export async function cachedFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  duration?: number
): Promise<T> {
  const cached = apiCache.get<T>(key);
  if (cached !== null) {
    console.log(`[Cache HIT] ${key}`);
    return cached;
  }

  console.log(`[Cache MISS] ${key}`);
  const data = await fetcher();
  apiCache.set(key, data, duration);
  return data;
}
