/**
 * Asset configuration — single source of truth for all tracked assets.
 * To add a new asset: add an entry here. Everything else adapts automatically.
 */
export const ASSETS = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    category: 'crypto',
    yahooSymbol: 'BTC-USD',
    coingeckoId: 'bitcoin',
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    category: 'crypto',
    yahooSymbol: 'ETH-USD',
    coingeckoId: 'ethereum',
  },
  {
    id: 'sp500',
    symbol: 'SPX',
    name: 'S&P 500',
    category: 'index',
    yahooSymbol: 'SPY',
    priceLabel: 'SPY ETF',
  },
  {
    id: 'nasdaq',
    symbol: 'QQQ',
    name: 'Nasdaq',
    category: 'index',
    yahooSymbol: 'QQQ',
    priceLabel: 'QQQ ETF',
  },
  {
    id: 'gold',
    symbol: 'XAU',
    name: 'Gold',
    category: 'commodity',
    yahooSymbol: 'GC=F',
  },
  {
    id: 'oil',
    symbol: 'WTI',
    name: 'Crude Oil',
    category: 'commodity',
    yahooSymbol: 'CL=F',
  },
  {
    id: 'dxy',
    symbol: 'DXY',
    name: 'US Dollar Index',
    category: 'currency',
    yahooSymbol: 'DX-Y.NYB',
  },
  {
    id: 'us10y',
    symbol: 'TNX',
    name: 'US 10Y Treasury',
    category: 'bond',
    yahooSymbol: '^TNX',
    isYield: true,
  },
]

export function getAssetConfig(id) {
  return ASSETS.find((a) => a.id === id)
}
