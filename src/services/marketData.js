import { ASSETS } from '../data/assets'

const YAHOO_PROXY = '/api/yahoo'

/**
 * Fetch quotes from Yahoo Finance via proxy (avoids CORS).
 * Returns a Map of yahooSymbol → { price, previousClose, change, changePercent, updatedAt }
 */
async function fetchYahooQuotes(symbols) {
  const results = new Map()

  // Fetch in parallel, one request per symbol (Yahoo v8 chart only takes one at a time)
  const fetches = symbols.map(async (sym) => {
    try {
      const encodedSym = encodeURIComponent(sym)
      const res = await fetch(`${YAHOO_PROXY}?symbol=${encodedSym}`)
      if (!res.ok) throw new Error(`Yahoo HTTP ${res.status}`)

      const data = await res.json()
      const meta = data?.chart?.result?.[0]?.meta
      if (!meta) throw new Error('No chart data')

      const price = meta.regularMarketPrice
      const previousClose = meta.chartPreviousClose ?? meta.previousClose
      const change = price - previousClose
      const changePercent = previousClose ? ((change / previousClose) * 100) : 0

      results.set(sym, {
        price,
        previousClose,
        change,
        changePercent,
        updatedAt: new Date(meta.regularMarketTime * 1000).toISOString(),
      })
    } catch (err) {
      console.warn(`Yahoo fetch failed for ${sym}:`, err.message)
      results.set(sym, null)
    }
  })

  await Promise.all(fetches)
  return results
}

/**
 * Fetch crypto prices from CoinGecko (free, no key, CORS-friendly).
 * Used as fallback/supplement for crypto assets.
 */
async function fetchCoinGeckoQuotes(ids) {
  try {
    const idsStr = ids.join(',')
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${idsStr}&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true`
    )
    if (!res.ok) throw new Error(`CoinGecko HTTP ${res.status}`)

    const data = await res.json()
    const results = new Map()

    for (const id of ids) {
      const entry = data[id]
      if (entry) {
        results.set(id, {
          price: entry.usd,
          changePercent: entry.usd_24h_change ?? 0,
          updatedAt: entry.last_updated_at
            ? new Date(entry.last_updated_at * 1000).toISOString()
            : new Date().toISOString(),
        })
      }
    }
    return results
  } catch (err) {
    console.warn('CoinGecko fetch failed:', err.message)
    return new Map()
  }
}

/**
 * Main entry point: fetches all asset prices, merges sources, returns
 * an array of { ...assetConfig, price, previousClose, change, changePercent, direction, updatedAt }
 */
export async function fetchAllQuotes() {
  const yahooSymbols = ASSETS.map((a) => a.yahooSymbol)
  const cryptoIds = ASSETS.filter((a) => a.coingeckoId).map((a) => a.coingeckoId)

  // Fire both in parallel
  const [yahooData, geckoData] = await Promise.all([
    fetchYahooQuotes(yahooSymbols),
    cryptoIds.length > 0 ? fetchCoinGeckoQuotes(cryptoIds) : Promise.resolve(new Map()),
  ])

  return ASSETS.map((asset) => {
    // Primary: Yahoo Finance
    const yahoo = yahooData.get(asset.yahooSymbol)

    // Fallback for crypto: CoinGecko
    const gecko = asset.coingeckoId ? geckoData.get(asset.coingeckoId) : null

    let price = null
    let previousClose = null
    let changePercent = null
    let updatedAt = null

    if (yahoo) {
      price = yahoo.price
      previousClose = yahoo.previousClose
      changePercent = yahoo.changePercent
      updatedAt = yahoo.updatedAt
    } else if (gecko) {
      // CoinGecko doesn't give previousClose, just change%
      price = gecko.price
      changePercent = gecko.changePercent
      updatedAt = gecko.updatedAt
    }

    const direction = changePercent !== null
      ? changePercent >= 0 ? 'up' : 'down'
      : 'flat'

    return {
      ...asset,
      price,
      previousClose,
      change: previousClose ? price - previousClose : null,
      changePercent: changePercent !== null ? parseFloat(changePercent.toFixed(2)) : null,
      direction,
      updatedAt,
      hasData: price !== null,
    }
  })
}
