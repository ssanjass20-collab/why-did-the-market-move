import { Clock, TrendingUp, ChevronDown, ArrowUpRight, ArrowDownRight, BarChart3 } from 'lucide-react'
import { marketMoves, mainShock, eli15Summary, marketDate, lastUpdated, marketSentiment } from '../data/mockData'
import ShockCard from '../components/ShockCard'
import MoveCard from '../components/MoveCard'
import ELI15Section from '../components/ELI15Section'

export default function HomePage() {
  const quickStats = marketMoves.map((m) => ({
    symbol: m.symbol,
    change: m.change,
    direction: m.direction,
  }))

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* ─── Hero Section ─── */}
      <section className="relative pt-8 sm:pt-16 pb-4 animate-fade-in">
        {/* Subtle radial glow behind hero */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gain opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gain" />
            </span>
            <span className="text-xs font-medium text-dark-200 tracking-wide">
              Updated {lastUpdated} · {marketDate}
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

        {/* Ticker strip */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-2xl border border-white/5 bg-dark-900/60 backdrop-blur-sm px-2 py-2 overflow-x-auto max-w-full">
            {quickStats.map((s) => (
              <div
                key={s.symbol}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                <span className="text-xs font-semibold text-dark-200 font-mono">
                  {s.symbol}
                </span>
                <span
                  className={`flex items-center text-xs font-bold font-mono ${
                    s.direction === 'up' ? 'text-gain' : 'text-loss'
                  }`}
                >
                  {s.direction === 'up' ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {s.change > 0 ? '+' : ''}{s.change}%
                </span>
              </div>
            ))}
          </div>
        </div>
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
                The 6 biggest moves, explained simply
              </p>
            </div>
          </div>

          {/* Sentiment pill */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <BarChart3 className="h-4 w-4 text-gain" />
            <span className="text-sm font-medium text-dark-200">
              Sentiment: <span className="text-gain font-semibold">{marketSentiment.label}</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {marketMoves.map((move, i) => (
            <MoveCard key={move.id} move={move} index={i} />
          ))}
        </div>
      </section>

      {/* ─── Main Story of the Day ─── */}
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
              The single biggest move that's driving markets
            </p>
          </div>
        </div>
        <ShockCard move={mainShock} />
      </section>

      {/* ─── Explain Like I'm 15 ─── */}
      <section>
        <ELI15Section summary={eli15Summary} />
      </section>

      {/* ─── Disclaimer ─── */}
      <div className="text-center py-4 animate-fade-in">
        <div className="inline-flex items-center gap-2 text-dark-500 text-xs mb-2">
          <Clock className="h-3 w-3" />
          <span>Last updated {lastUpdated}</span>
        </div>
        <p className="text-dark-500 text-xs max-w-lg mx-auto">
          This is not financial advice. Market explanations are simplified for
          educational purposes. Always do your own research before making
          investment decisions.
        </p>
      </div>
    </div>
  )
}
