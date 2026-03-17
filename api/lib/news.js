/**
 * News fetching service — gathers recent headlines for a given asset.
 *
 * Providers (in priority order):
 * 1. NewsAPI.org (if NEWSAPI_KEY is set) — best quality
 * 2. Google News RSS (free, no key) — always-on fallback
 *
 * Each provider returns: [{ title, source, url, publishedAt }]
 */

const GOOGLE_NEWS_RSS = 'https://news.google.com/rss/search'

/**
 * Fetch from Google News RSS (free, no key, no CORS issues server-side).
 */
async function fetchGoogleNews(query, maxResults = 5) {
  try {
    const params = new URLSearchParams({
      q: query,
      hl: 'en-US',
      gl: 'US',
      ceid: 'US:en',
    })
    const res = await fetch(`${GOOGLE_NEWS_RSS}?${params}`)
    if (!res.ok) throw new Error(`Google News HTTP ${res.status}`)

    const xml = await res.text()

    // Simple XML parsing (no dependency needed for RSS)
    const items = []
    const itemRegex = /<item>([\s\S]*?)<\/item>/g
    let match
    while ((match = itemRegex.exec(xml)) && items.length < maxResults) {
      const itemXml = match[1]
      const title = itemXml.match(/<title>(.*?)<\/title>/)?.[1] || ''
      const pubDate = itemXml.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || ''
      const source = itemXml.match(/<source.*?>(.*?)<\/source>/)?.[1] || ''
      const link = itemXml.match(/<link>(.*?)<\/link>/)?.[1] || ''

      // Clean HTML entities
      const cleanTitle = title
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&').replace(/&quot;/g, '"')
        .replace(/ - .*$/, '') // Remove " - Source Name" suffix

      if (cleanTitle) {
        items.push({
          title: cleanTitle,
          source: source || 'Google News',
          url: link,
          publishedAt: pubDate ? new Date(pubDate).toISOString() : null,
        })
      }
    }
    return items
  } catch (err) {
    console.warn('Google News fetch failed:', err.message)
    return []
  }
}

/**
 * Fetch from NewsAPI.org (requires NEWSAPI_KEY env var).
 * Free tier: 100 requests/day, perfect for our use case.
 */
async function fetchNewsAPI(query, maxResults = 5) {
  const apiKey = process.env.NEWSAPI_KEY
  if (!apiKey) return null // Signal to use fallback

  try {
    const params = new URLSearchParams({
      q: query,
      sortBy: 'publishedAt',
      pageSize: String(maxResults),
      language: 'en',
      apiKey,
    })
    const res = await fetch(`https://newsapi.org/v2/everything?${params}`)
    if (!res.ok) throw new Error(`NewsAPI HTTP ${res.status}`)

    const data = await res.json()
    if (data.status !== 'ok') throw new Error(data.message || 'NewsAPI error')

    return (data.articles || []).map((a) => ({
      title: a.title,
      source: a.source?.name || 'Unknown',
      url: a.url,
      publishedAt: a.publishedAt,
    }))
  } catch (err) {
    console.warn('NewsAPI fetch failed:', err.message)
    return null // null = try fallback; [] = no results
  }
}

/**
 * Search queries tailored to each asset type.
 */
const ASSET_QUERIES = {
  bitcoin: 'Bitcoin BTC price today',
  ethereum: 'Ethereum ETH price today',
  sp500: 'S&P 500 stock market today',
  nasdaq: 'Nasdaq tech stocks today',
  gold: 'Gold price today market',
  oil: 'Oil crude price OPEC today',
  dxy: 'US dollar index DXY today',
  us10y: 'Treasury yield 10 year bond today',
}

/**
 * Main entry: fetch news headlines for an asset.
 * Tries NewsAPI first (if key provided), falls back to Google News RSS.
 */
export async function fetchNewsForAsset(assetId, maxResults = 5) {
  const query = ASSET_QUERIES[assetId] || `${assetId} price market today`

  // Try NewsAPI first
  const newsApiResults = await fetchNewsAPI(query, maxResults)
  if (newsApiResults !== null && newsApiResults.length > 0) {
    return { provider: 'newsapi', headlines: newsApiResults }
  }

  // Fallback: Google News RSS
  const googleResults = await fetchGoogleNews(query, maxResults)
  return { provider: 'google-news', headlines: googleResults }
}

/**
 * Fetch news for multiple assets in parallel.
 */
export async function fetchNewsForAllAssets(assetIds, maxResults = 5) {
  const results = {}
  await Promise.all(
    assetIds.map(async (id) => {
      results[id] = await fetchNewsForAsset(id, maxResults)
    })
  )
  return results
}
