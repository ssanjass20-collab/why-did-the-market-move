import { useState, useEffect, useCallback } from 'react'
import { fetchAllQuotes } from '../services/marketData'

const REFRESH_INTERVAL = 60_000 // 60 seconds

/**
 * Hook that fetches live market data and auto-refreshes.
 * Returns { assets, loading, error, lastUpdated, refresh }
 */
export function useMarketData() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const refresh = useCallback(async () => {
    try {
      setError(null)
      const data = await fetchAllQuotes()
      setAssets(data)
      setLastUpdated(new Date())
    } catch (err) {
      console.error('Market data fetch failed:', err)
      setError(err.message || 'Failed to fetch market data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [refresh])

  return { assets, loading, error, lastUpdated, refresh }
}
