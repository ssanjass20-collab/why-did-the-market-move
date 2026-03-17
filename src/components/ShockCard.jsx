import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Zap, Share2, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import ConfidenceBadge from './ConfidenceBadge'
import { formatPrice, shareAsImage } from '../utils/helpers'

export default function ShockCard({ move }) {
  const cardRef = useRef(null)
  if (!move) return null

  const isUp = move.direction === 'up'
  const changeStr = move.changePercent !== null && move.changePercent !== undefined
    ? `${move.changePercent >= 0 ? '+' : ''}${move.changePercent.toFixed(2)}%`
    : '—'

  return (
    <div
      ref={cardRef}
      className="relative rounded-2xl overflow-hidden animate-fade-in glow-shock"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-shock/8 via-dark-900 to-dark-950 animate-gradient" />
      <div className="absolute inset-0 border border-shock/15 rounded-2xl" />

      <div className="relative p-6 sm:p-8">
        {/* Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-shock/15">
              <Zap className="h-4 w-4 text-shock" />
            </div>
            <span className="text-shock text-sm font-bold uppercase tracking-wider">
              Biggest Move Today
            </span>
          </div>
          <button
            onClick={() =>
              shareAsImage(cardRef.current, `shock-${move.symbol}.png`)
            }
            className="p-2 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all"
            title="Share as image"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        <Link to={`/asset/${move.id}`} className="block">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {move.name}
                </h2>
                <span className="text-dark-400 text-lg font-mono">
                  {move.symbol}
                </span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="text-3xl sm:text-4xl font-bold text-white font-mono tracking-tight">
                  {move.isYield ? `${move.price?.toFixed(3)}%` : `$${formatPrice(move.price)}`}
                </span>
                <span
                  className={`flex items-center gap-1 text-xl sm:text-2xl font-bold font-mono ${
                    isUp ? 'text-gain' : 'text-loss'
                  }`}
                >
                  {isUp ? (
                    <ArrowUpRight className="h-6 w-6" />
                  ) : (
                    <ArrowDownRight className="h-6 w-6" />
                  )}
                  {changeStr}
                </span>
              </div>
            </div>
          </div>

          {move.shortWhy && (
            <p className="text-base sm:text-lg text-dark-200 leading-relaxed mb-4 max-w-3xl">
              {move.shortWhy}
            </p>
          )}

          {move.whatItMeans && (
            <div className="rounded-xl bg-dark-800/40 border border-white/5 p-4 mb-4 max-w-3xl">
              <p className="text-xs font-medium text-dark-400 uppercase tracking-wider mb-1.5">
                What it means for you
              </p>
              <p className="text-sm sm:text-base text-dark-200 leading-relaxed">
                {move.whatItMeans}
              </p>
            </div>
          )}

          <div className="flex items-center gap-4">
            {move.confidence && <ConfidenceBadge level={move.confidence} />}
            <span className="text-sm text-dark-400 hover:text-accent-bright transition-colors">
              Full breakdown →
            </span>
          </div>
        </Link>
      </div>
    </div>
  )
}
