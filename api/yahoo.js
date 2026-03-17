// Vercel Serverless Function: /api/yahoo
// Proxies Yahoo Finance requests to avoid CORS in production.
// No API key required.

export default async function handler(req, res) {
  const { symbol = 'SPY' } = req.query

  try {
    const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1d`

    const response = await fetch(yahooUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      },
    })

    if (!response.ok) {
      return res.status(response.status).json({
        error: `Yahoo Finance returned ${response.status}`,
      })
    }

    const data = await response.json()

    // Cache for 30 seconds on Vercel edge, 60s stale-while-revalidate
    res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60')
    res.setHeader('Access-Control-Allow-Origin', '*')

    return res.status(200).json(data)
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}
