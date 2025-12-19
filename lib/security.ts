// Security utilities - Rate limiting, IP tracking, and protection

interface RateLimitEntry {
  count: number
  resetAt: number
}

class RateLimiter {
  private limits: Map<string, RateLimitEntry> = new Map()
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests = 10, windowMs = 60000) {
    this.maxRequests = maxRequests
    this.windowMs = windowMs
  }

  check(identifier: string): { allowed: boolean; remainingRequests: number } {
    const now = Date.now()
    const entry = this.limits.get(identifier)

    // Clean up old entries periodically
    if (this.limits.size > 10000) {
      this.cleanup(now)
    }

    if (!entry || now > entry.resetAt) {
      this.limits.set(identifier, {
        count: 1,
        resetAt: now + this.windowMs,
      })
      return { allowed: true, remainingRequests: this.maxRequests - 1 }
    }

    if (entry.count >= this.maxRequests) {
      return { allowed: false, remainingRequests: 0 }
    }

    entry.count++
    return {
      allowed: true,
      remainingRequests: this.maxRequests - entry.count,
    }
  }

  private cleanup(now: number) {
    for (const [key, entry] of this.limits.entries()) {
      if (now > entry.resetAt) {
        this.limits.delete(key)
      }
    }
  }
}

// Different rate limiters for different operations
export const rateLimiters = {
  upload: new RateLimiter(3, 3600000), // 3 uploads per hour
  rating: new RateLimiter(20, 3600000), // 20 ratings per hour
  download: new RateLimiter(50, 3600000), // 50 downloads per hour
  support: new RateLimiter(3, 3600000), // Added support rate limiter for ticket submissions
}

export async function getClientIP(): Promise<string> {
  // In production, this would get the real IP from headers
  // For now, we'll use a placeholder that can be enhanced later
  if (typeof window !== "undefined") {
    return "client-" + Math.random().toString(36).substring(7)
  }
  return "server-request"
}

export function sanitizeFileName(fileName: string): string {
  return fileName
    .replace(/[^a-zA-Z0-9\u0600-\u06FF._-]/g, "_")
    .replace(/_{2,}/g, "_")
    .substring(0, 100)
}

export function generateSecureId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`
}

export async function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
): Promise<{ allowed: boolean; timeUntilReset: number }> {
  const identifier = `${key}-${await getClientIP()}`
  const now = Date.now()

  // Create a temporary rate limiter for this specific operation
  const limiter = new RateLimiter(maxRequests, windowMs)
  const result = limiter.check(identifier)

  return {
    allowed: result.allowed,
    timeUntilReset: result.allowed ? 0 : windowMs,
  }
}
