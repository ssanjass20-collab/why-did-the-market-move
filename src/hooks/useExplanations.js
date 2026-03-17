import { useState, useEffect, useCallback } from 'react'

const REFRESH_INTERVAL = 5 * 60_000 // 5 minutes (explanations don't need 60s refresh)

/**
 * Hook that fetches AI-generated explanations from /api/explain.
 * Returns { explanations, dailySummary, loading, error, meta, refresh }
 */
export function useExplanations() {
  const [explanations, setExplanations] = useState({})
  const [dailySummary, setDailySummary] = useState(null)
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    try {
      setError(null)
      const res = await fetch('/api/explain?assets=all')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const data = await res.json()
      setExplanations(data.assets || {})
      setDailySummary(data.dailySummary || null)
      setMeta(data.meta || null)
    } catch (err) {
      console.error('Explanations fetch failed:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [refresh])

  return { explanations, dailySummary, meta, loading, error, refresh }
}
