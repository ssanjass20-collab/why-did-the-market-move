/**
 * Static content for each asset — explanations, context, etc.
 * These are editorial content, not live data.
 * In a real product, this would come from an AI/editorial API.
 */
export const assetContent = {
  bitcoin: {
    confidence: 'high',
    shortWhy: 'Institutional momentum continues as Bitcoin ETF inflows stay elevated and post-halving supply dynamics tighten.',
    whatItMeans: 'Big banks are still piling into Bitcoin through ETFs. When Wall Street is buying, it usually pushes prices higher. Supply is also getting scarcer after the halving.',
    fullExplanation: 'Bitcoin continues to see sustained institutional interest through spot ETFs, with cumulative net inflows exceeding expectations. The post-halving supply reduction is creating scarcity dynamics while demand from institutional allocators remains strong. Macro tailwinds from potential rate cuts add further support.',
    relatedAssets: ['Ethereum', 'Coinbase stock', 'MicroStrategy'],
    watchNext: 'Watch ETF flow data weekly. A sustained drop in inflows could signal fading institutional appetite.',
    eli15: 'Big investors keep buying Bitcoin through special funds, and there\'s less new Bitcoin being created. More demand + less supply = price goes up.',
  },
  ethereum: {
    confidence: 'high',
    shortWhy: 'Layer 2 activity hits new records while spot ETH ETF inflows accelerate. The ecosystem is growing.',
    whatItMeans: 'More apps are being built on Ethereum than ever. When the platform gets more useful, demand for ETH rises. ETF inflows show Wall Street is interested too.',
    fullExplanation: 'Ethereum\'s Layer 2 networks (Arbitrum, Base, Optimism) posted record transaction volumes, signaling growing real-world usage. Spot Ethereum ETF inflows have accelerated alongside broader crypto market momentum. The upcoming Pectra upgrade is expected to improve scalability further.',
    relatedAssets: ['Bitcoin', 'Arbitrum', 'Lido DAO'],
    watchNext: 'Ethereum\'s Pectra upgrade timeline is the key catalyst. L2 transaction volume trends signal ecosystem health.',
    eli15: 'More people are actually using Ethereum for apps and stuff, and big investors are buying it through special funds too.',
  },
  sp500: {
    confidence: 'high',
    shortWhy: 'Markets react to the latest economic data and Fed commentary on the interest rate path.',
    whatItMeans: 'The S&P 500 reflects how investors feel about the overall economy. Rate expectations and earnings drive most of the daily movement.',
    fullExplanation: 'The S&P 500 moves primarily on macroeconomic signals — inflation data, employment reports, and Fed commentary. Corporate earnings season and sector rotation also drive significant intraday moves. The index is a barometer for overall market sentiment.',
    relatedAssets: ['Nasdaq', '10Y Treasury yield', 'Gold'],
    watchNext: 'Next FOMC meeting and jobs report are the key events. Watch the 10Y yield for signals.',
    eli15: 'This tracks the 500 biggest US companies. It goes up when people think the economy is doing well and down when they\'re worried.',
  },
  nasdaq: {
    confidence: 'high',
    shortWhy: 'Tech stocks move on rate expectations and AI spending momentum from mega-cap earnings.',
    whatItMeans: 'The Nasdaq is heavy on tech. When interest rates look like they\'ll drop, tech stocks rally because cheap money fuels growth companies.',
    fullExplanation: 'The Nasdaq is disproportionately weighted toward technology and growth stocks, making it highly sensitive to interest rate expectations. AI capex cycles, mega-cap earnings, and semiconductor demand trends are the primary fundamental drivers in the current environment.',
    relatedAssets: ['S&P 500', 'Semiconductor ETF', 'ARKK'],
    watchNext: 'Mega-cap tech earnings and AI capex guidance set the tone. Watch for rate-cut probability shifts.',
    eli15: 'This tracks mostly tech companies like Apple and Google. They love cheap borrowing, so when rates might drop, this index rips.',
  },
  gold: {
    confidence: 'medium',
    shortWhy: 'Geopolitical uncertainty and central bank buying continue to support gold as a safe-haven asset.',
    whatItMeans: 'When the world feels uncertain, people buy gold. Central banks are also stockpiling it at record rates, which keeps demand high.',
    fullExplanation: 'Gold benefits from a combination of geopolitical risk premiums, dovish monetary policy expectations lowering real yields, and sustained central bank purchases near record levels. It serves as both an inflation hedge and a safe-haven asset during periods of elevated uncertainty.',
    relatedAssets: ['Silver', 'Swiss Franc', 'Defense stocks'],
    watchNext: 'Geopolitical developments and real yield movements are the key drivers. Central bank purchase reports matter too.',
    eli15: 'Gold goes up when people are scared about the world. Countries are also buying tons of it, which pushes the price higher.',
  },
  oil: {
    confidence: 'high',
    shortWhy: 'Oil prices react to OPEC+ supply decisions and global demand signals from economic data.',
    whatItMeans: 'Oil prices affect everything from gas prices to inflation. OPEC controls supply, and economic growth drives demand. The balance between these two moves the price.',
    fullExplanation: 'Crude oil pricing is driven by the supply-demand balance, with OPEC+ production decisions on the supply side and global economic activity (especially China) on the demand side. US inventory data, geopolitical risk in producing regions, and the dollar\'s strength also play significant roles.',
    relatedAssets: ['Exxon Mobil', 'Chevron', 'Energy ETF XLE'],
    watchNext: 'Weekly US inventory data and OPEC+ meeting outcomes. China demand signals are the wildcard.',
    eli15: 'Oil countries decide how much to pump, and the global economy decides how much it needs. When supply and demand don\'t match, prices swing.',
  },
  dxy: {
    confidence: 'medium',
    shortWhy: 'The dollar moves on relative interest rate expectations between the US and other major economies.',
    whatItMeans: 'A stronger dollar makes imports cheaper but hurts US exporters and emerging markets. It also tends to pressure gold and commodities.',
    fullExplanation: 'The US Dollar Index measures the dollar against a basket of major currencies (EUR, JPY, GBP, CAD, SEK, CHF). It\'s primarily driven by relative interest rate differentials, economic growth expectations, and safe-haven flows during global stress events.',
    relatedAssets: ['Euro', 'Japanese Yen', 'Gold (inverse)'],
    watchNext: 'Fed vs ECB/BOJ rate paths drive the dollar. Watch interest rate differentials and trade balance data.',
    eli15: 'This measures how strong the US dollar is compared to other currencies. When the US economy looks stronger, the dollar gets stronger too.',
  },
  us10y: {
    confidence: 'high',
    shortWhy: 'Treasury yields reflect market expectations for inflation and the Fed\'s rate path.',
    whatItMeans: 'The 10-year yield affects mortgage rates, car loans, and corporate borrowing costs. When it goes up, borrowing gets more expensive for everyone.',
    fullExplanation: 'The 10-year Treasury yield is the benchmark risk-free rate in the US. It\'s driven by inflation expectations, Fed policy outlook, government debt supply (Treasury auctions), and global demand for safe assets. It directly influences mortgage rates, corporate bond yields, and stock valuations.',
    relatedAssets: ['S&P 500 (inverse)', '30Y Mortgage Rate', 'Corporate bonds'],
    watchNext: 'CPI/PPI data and Fed dot plot projections. Treasury auction demand signals are also important.',
    eli15: 'This is the interest rate the government pays to borrow money for 10 years. When it goes up, everything from home loans to car loans gets pricier.',
  },
}

export const eli15Summary =
  "Here's what's moving markets right now: Watch the Fed for clues on rate cuts — that drives everything from stocks to crypto. Bitcoin and Ethereum are riding institutional ETF momentum. Oil swings on OPEC supply decisions. Gold stays elevated because the world is uncertain. And the 10-year yield? That's the number that sets the price of borrowing for basically everyone."

export function getAssetContent(id) {
  return assetContent[id] || null
}
