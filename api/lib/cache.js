/**
 * Simple in-memory + edge cache layer for API responses.
 *
 * Strategy:
 * - In-memory Map for same-invocation dedup (serverless warm starts)
 * - Vercel edge cache headers for cross-request caching
 * - TTL-based expiration
 *
 * For production at scale, swap this for Redis/KV.
 */

const cache = new Map()

const DEFAULT_TTL_MS = 5 * 60 * 1000 // 5 minutes

/**
 * Get a cached value if it exists and hasn't expired.
 */
export function cacheGet(key) {
  const entry = cache.get(key)
  if (!entry) return null
  if (Date.now() > entry.expiresAt) {
    cache.delete(key)
    return null
  }
  return entry.value
}

/**
 * Set a cached value with TTL.
 */
export function cacheSet(key, value, ttlMs = DEFAULT_TTL_MS) {
  cache.set(key, {
    value,
    expiresAt: Date.now() + ttlMs,
    cachedAt: new Date().toISOString(),
  })
}

/**
 * Helper: get-or-fetch pattern.
 * If cache has a fresh value, return it. Otherwise, call fetcher and cache result.
 */
export async function cacheGetOrFetch(key, fetcher, ttlMs = DEFAULT_TTL_MS) {
  const cached = cacheGet(key)
  if (cached !== null) {
    return { data: cached, fromCache: true }
  }

  const data = await fetcher()
  cacheSet(key, data, ttlMs)
  return { data, fromCache: false }
}

/**
 * Cache TTL constants for different data types.
 */
export const CACHE_TTLS = {
  MARKET_DATA: 60 * 1000,          // 1 minute — prices change frequently
  NEWS: 10 * 60 * 1000,            // 10 minutes — headlines don't change that fast
  EXPLANATIONS: 15 * 60 * 1000,    // 15 minutes — AI explanations are expensive
  DAILY_SUMMARY: 30 * 60 * 1000,   // 30 minutes — daily summary is stable
}
