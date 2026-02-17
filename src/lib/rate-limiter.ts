interface RateLimitEntry {
  timestamps: number[];
  blockedUntil?: number;
}

class RateLimiter {
  private limits = new Map<string, RateLimitEntry>();
  private defaultLimit: number;
  private defaultWindow: number;

  constructor(limit: number = 100, window: number = 60000) {
    this.defaultLimit = limit;
    this.defaultWindow = window;
  }

  check(identifier: string, limit?: number, window?: number): {
    allowed: boolean;
    remaining: number;
    resetTime: number;
  } {
    const now = Date.now();
    const entry = this.limits.get(identifier) || { timestamps: [] };

    if (entry.blockedUntil && entry.blockedUntil > now) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: entry.blockedUntil
      };
    }

    const requestLimit = limit || this.defaultLimit;
    const requestWindow = window || this.defaultWindow;

    const recentRequests = entry.timestamps.filter(
      timestamp => now - timestamp < requestWindow
    );

    if (recentRequests.length >= requestLimit) {
      const blockedUntil = now + requestWindow;
      entry.blockedUntil = blockedUntil;
      this.limits.set(identifier, entry);

      console.warn(`[RateLimiter] ${identifier} exceeded rate limit. Blocked until ${new Date(blockedUntil).toISOString()}`);

      return {
        allowed: false,
        remaining: 0,
        resetTime: blockedUntil
      };
    }

    recentRequests.push(now);
    entry.timestamps = recentRequests;
    entry.blockedUntil = undefined;
    this.limits.set(identifier, entry);

    return {
      allowed: true,
      remaining: requestLimit - recentRequests.length,
      resetTime: now + requestWindow
    };
  }

  reset(identifier?: string): void {
    if (identifier) {
      this.limits.delete(identifier);
    } else {
      this.limits.clear();
    }
  }

  cleanup(): void {
    const now = Date.now();
    for (const [identifier, entry] of this.limits.entries()) {
      const recentRequests = entry.timestamps.filter(
        timestamp => now - timestamp < this.defaultWindow
      );

      if (recentRequests.length === 0) {
        this.limits.delete(identifier);
      } else {
        entry.timestamps = recentRequests;
        this.limits.set(identifier, entry);
      }
    }
  }
}

export const apiRateLimiter = new RateLimiter(100, 60000);

export function checkRateLimit(
  identifier: string,
  limit?: number,
  window?: number
): {
  allowed: boolean;
  remaining: number;
  resetTime: number;
} {
  return apiRateLimiter.check(identifier, limit, window);
}

setInterval(() => {
  apiRateLimiter.cleanup();
}, 60000);
