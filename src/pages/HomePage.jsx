import {
  Clock,
  TrendingUp,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import { getAssetContent } from '../data/mockData'
import { useMarketData } from '../hooks/useMarketData'
import { useExplanations } from '../hooks/useExplanations'
import ShockCard from '../components/ShockCard'
import MoveCard from '../components/MoveCard'
import ELI15Section from '../components/ELI15Section'
import LoadingSkeleton from '../components/LoadingSkeleton'
import ErrorState from '../components/ErrorState'

function formatTime(date) {
  if (!date) return ''
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  })
}

function formatDate(date) {
  if (!date) return ''
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function HomePage() {
  const { assets, loading: priceLoading, error: priceError, lastUpdated, refresh: refreshPrices } = useMarketData()
  const { explanations, dailySummary, meta, loading: explainLoading, refresh: refreshExplanations } = useExplanations()

  const loading = priceLoading
  const error = priceError

  // Merge: live prices + AI explanations + fallback editorial content
  const enrichedAssets = assets.map((asset) => {
    const aiExplanation = explanations[asset.id]
    const fallbackContent = getAssetContent(asset.id) || {}

    // AI explanations override fallback editorial content when available
    const shortWhy = aiExplanation?.shortWhy || fallbackContent.shortWhy
    const whatItMeans = aiExplanation?.whatItMeans || fallbackContent.whatItMeans
    const eli15 = aiExplanation?.eli15 || fallbackContent.eli15
    const confidence = aiExplanation?.confidence || fallbackContent.confidence || 'medium'

    return {
      ...asset,
      ...fallbackContent,
      shortWhy,
      whatItMeans,
      eli15,
      confidence,
      confidenceReason: aiExplanation?.confidenceReason || null,
      explanationSource: aiExplanation?.source || 'editorial',
    }
  })

  // Find the biggest absolute % mover for "Main Story"
  const mainStory = enrichedAssets.length > 0
    ? enrichedAssets.reduce((max, a) =>
        a.hasData && Math.abs(a.changePercent ?? 0) > Math.abs(max.changePercent ?? 0) ? a : max,
      enrichedAssets[0])
    : null

  // Dynamic ELI15 summary: AI-generated > static fallback
  const eli15Text = dailySummary?.summary
    || "Here's what's moving markets right now. Check back soon for an AI-generated summary of today's moves."

  // Market sentiment based on how many assets are up
  const upCount = enrichedAssets.filter((a) => a.direction === 'up').length
  const sentiment = upCount >= 6 ? 'Bullish' : upCount >= 4 ? 'Leaning Bullish' : upCount >= 3 ? 'Mixed' : 'Bearish'
  const sentimentColor = upCount >= 4 ? 'text-gain' : upCount >= 3 ? 'text-medium' : 'text-loss'

  const handleRefreshAll = () => {
    refreshPrices()
    refreshExplanations()
  }

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* ─── Hero Section ─── */}
      <section className="relative pt-8 sm:pt-16 pb-4 animate-fade-in">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gain opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gain" />
            </span>
            <span className="text-xs font-medium text-dark-200 tracking-wide">
              Live data
              {lastUpdated && <> · Updated {formatTime(lastUpdated)}</>}
              {meta?.aiEnabled && (
                <> · <Sparkles className="inline h-3 w-3 text-accent-bright" /> AI explanations</>
              )}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-5">
            Market move explanation
            <br />
            <span className="bg-gradient-to-r from-accent-bright to-accent bg-clip-text text-transparent">
              (last 24 hours)
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-dark-300 leading-relaxed max-w-2xl mx-auto mb-8">
            Understand why major markets moved in the past 24 hours.
            <br className="hidden sm:block" />
            No jargon. No paywall. Just clarity.
          </p>

          <a
            href="#market-movers"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-accent to-accent-bright text-white font-semibold text-base shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            See today's market moves
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>

        {/* Ticker strip — live prices */}
        {!loading && enrichedAssets.length > 0 && (
          <div className="mt-12 sm:mt-16 flex justify-center">
            <div className="inline-flex items-center gap-1 rounded-2xl border border-white/5 bg-dark-900/60 backdrop-blur-sm px-2 py-2 overflow-x-auto max-w-full">
              {enrichedAssets.filter((a) => a.hasData).map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap"
                >
                  <span className="text-xs font-semibold text-dark-200 font-mono">
                    {a.symbol}
                  </span>
                  <span
                    className={`flex items-center text-xs font-bold font-mono ${
                      a.direction === 'up' ? 'text-gain' : 'text-loss'
                    }`}
                  >
                    {a.direction === 'up' ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {a.changePercent > 0 ? '+' : ''}{a.changePercent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ─── Top Market Movers ─── */}
      <section id="market-movers">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
              <TrendingUp className="h-5 w-5 text-accent-bright" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Top Market Movers
              </h2>
              <p className="text-sm text-dark-400 mt-0.5">
                {enrichedAssets.length} assets tracked · Live prices
                {meta?.aiEnabled && ' · AI analysis'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Sentiment pill */}
            {!loading && (
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <BarChart3 className="h-4 w-4 text-dark-400" />
                <span className="text-sm font-medium text-dark-200">
                  Sentiment: <span className={`font-semibold ${sentimentColor}`}>{sentiment}</span>
                </span>
              </div>
            )}

            {/* Refresh button */}
            <button
              onClick={handleRefreshAll}
              disabled={loading}
              className="p-2 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all disabled:opacity-50"
              title="Refresh data"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Content states */}
        {loading && <LoadingSkeleton count={8} />}

        {error && !loading && (
          <ErrorState message={error} onRetry={handleRefreshAll} />
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {enrichedAssets.map((asset, i) => (
              <MoveCard key={asset.id} move={asset} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* ─── Main Story of the Day ─── */}
      {!loading && mainStory && mainStory.hasData && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-shock/10">
              <BarChart3 className="h-5 w-5 text-shock" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Main Story of the Day
              </h2>
              <p className="text-sm text-dark-400 mt-0.5">
                The single biggest move driving markets
              </p>
            </div>
          </div>
          <ShockCard move={mainStory} />
        </section>
      )}

      {/* ─── Explain Like I'm 15 ─── */}
      <section>
        <ELI15Section
          summary={eli15Text}
          source={dailySummary?.source}
        />
      </section>

      {/* ─── Disclaimer ─── */}
      <div className="text-center py-4 animate-fade-in">
        <div className="inline-flex items-center gap-2 text-dark-500 text-xs mb-2">
          <Clock className="h-3 w-3" />
          <span>
            {lastUpdated
              ? `Last updated ${formatTime(lastUpdated)} · ${formatDate(lastUpdated)}`
              : 'Loading...'}
          </span>
        </div>
        <p className="text-dark-500 text-xs max-w-lg mx-auto">
          This is not financial advice. Explanations are AI-generated and may not
          reflect all factors. Always do your own research before making investment decisions.
        </p>
      </div>
    </div>
  )
}
