/**
 * Vercel Serverless Function: /api/explain
 *
 * Orchestrates: market data → news → AI explanation → cached response.
 *
 * Query params:
 *   ?assets=bitcoin,ethereum,sp500  (comma-separated asset IDs, or "all")
 *
 * Returns JSON with explanations for each requested asset.
 */

import { ASSETS } from '../src/data/assets.js'
import { fetchNewsForAsset } from './lib/news.js'
import { generateExplanation, generateDailySummary } from './lib/ai.js'
import { cacheGetOrFetch, CACHE_TTLS } from './lib/cache.js'

/**
 * Fetch Yahoo quote server-side (same as api/yahoo.js but internal).
 */
async function fetchYahooQuote(yahooSymbol) {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahooSymbol)}?interval=1d&range=1d`
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' },
    })
    if (!res.ok) throw new Error(`Yahoo HTTP ${res.status}`)

    const data = await res.json()
    const meta = data?.chart?.result?.[0]?.meta
    if (!meta) throw new Error('No chart data')

    const price = meta.regularMarketPrice
    const previousClose = meta.chartPreviousClose ?? meta.previousClose
    const changePercent = previousClose ? ((price - previousClose) / previousClose) * 100 : 0

    return {
      price,
      previousClose,
      changePercent,
      direction: changePercent >= 0 ? 'up' : 'down',
      updatedAt: new Date(meta.regularMarketTime * 1000).toISOString(),
    }
  } catch (err) {
    console.warn(`Yahoo fetch failed for ${yahooSymbol}:`, err.message)
    return null
  }
}

export default async function handler(req, res) {
  const assetsParam = req.query.assets || 'all'
  const requestedIds = assetsParam === 'all'
    ? ASSETS.map((a) => a.id)
    : assetsParam.split(',').map((s) => s.trim()).filter(Boolean)

  // Filter to valid asset IDs
  const validAssets = ASSETS.filter((a) => requestedIds.includes(a.id))

  if (validAssets.length === 0) {
    return res.status(400).json({
      error: 'No valid asset IDs provided',
      validIds: ASSETS.map((a) => a.id),
    })
  }

  try {
    // Step 1: Fetch market data for all assets (cached 1 min)
    const priceResults = {}
    await Promise.all(
      validAssets.map(async (asset) => {
        const { data } = await cacheGetOrFetch(
          `price:${asset.id}`,
          () => fetchYahooQuote(asset.yahooSymbol),
          CACHE_TTLS.MARKET_DATA
        )
        priceResults[asset.id] = data
      })
    )

    // Step 2: Fetch news for all assets (cached 10 min)
    const newsResults = {}
    await Promise.all(
      validAssets.map(async (asset) => {
        const { data } = await cacheGetOrFetch(
          `news:${asset.id}`,
          () => fetchNewsForAsset(asset.id),
          CACHE_TTLS.NEWS
        )
        newsResults[asset.id] = data
      })
    )

    // Step 3: Generate explanations (cached 15 min)
    const explanations = {}
    await Promise.all(
      validAssets.map(async (asset) => {
        const priceData = priceResults[asset.id]
        if (!priceData) {
          explanations[asset.id] = { error: 'No price data available' }
          return
        }

        const headlines = newsResults[asset.id]?.headlines || []

        const { data, fromCache } = await cacheGetOrFetch(
          `explain:${asset.id}`,
          () => generateExplanation(asset, priceData, headlines),
          CACHE_TTLS.EXPLANATIONS
        )

        explanations[asset.id] = {
          ...data,
          cached: fromCache,
          price: priceData.price,
          previousClose: priceData.previousClose,
          changePercent: parseFloat(priceData.changePercent.toFixed(2)),
          direction: priceData.direction,
          priceUpdatedAt: priceData.updatedAt,
          headlineCount: headlines.length,
          newsProvider: newsResults[asset.id]?.provider || 'none',
        }
      })
    )

    // Step 4: Generate daily summary (cached 30 min)
    const assetsForSummary = validAssets.map((a) => ({
      ...a,
      ...(priceResults[a.id] || {}),
    })).filter((a) => a.price)

    const { data: dailySummary } = await cacheGetOrFetch(
      'daily-summary',
      () => generateDailySummary(assetsForSummary),
      CACHE_TTLS.DAILY_SUMMARY
    )

    // Response
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120')
    res.setHeader('Access-Control-Allow-Origin', '*')

    return res.status(200).json({
      generatedAt: new Date().toISOString(),
      assets: explanations,
      dailySummary,
      meta: {
        assetCount: validAssets.length,
        aiEnabled: !!process.env.OPENAI_API_KEY,
        newsProvider: process.env.NEWSAPI_KEY ? 'newsapi+google' : 'google-news',
      },
    })
  } catch (err) {
    console.error('Explain endpoint error:', err)
    return res.status(500).json({ error: err.message })
  }
}
