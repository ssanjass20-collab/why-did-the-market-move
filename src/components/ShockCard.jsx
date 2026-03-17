import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Zap, ArrowUpRight, ArrowDownRight, Flame } from 'lucide-react'
import ConfidenceBadge from './ConfidenceBadge'
import ShareMenu from './ShareMenu'
import { formatPrice } from '../utils/helpers'
import { useShare } from '../utils/share'

export default function ShockCard({ move }) {
  const cardRef = useRef(null)
  const { share, shareState } = useShare()
  if (!move) return null

  const isUp = move.direction === 'up'
  const absChange = Math.abs(move.changePercent ?? 0)
  const changeStr = move.changePercent !== null && move.changePercent !== undefined
    ? `${move.changePercent >= 0 ? '+' : ''}${move.changePercent.toFixed(2)}%`
    : '—'

  // Dramatic level based on move magnitude
  const isDramatic = absChange >= 3
  const isModerate = absChange >= 1

  const handleShare = (mode) => {
    share({ element: cardRef.current, move, mode })
  }

  return (
    <div
      ref={cardRef}
      className={`relative rounded-2xl overflow-hidden animate-fade-in ${
        isDramatic ? 'glow-shock' : ''
      }`}
    >
      {/* Background — more intense for bigger moves */}
      <div className={`absolute inset-0 ${
        isDramatic
          ? 'bg-gradient-to-br from-shock/12 via-dark-900 to-dark-950'
          : 'bg-gradient-to-br from-shock/6 via-dark-900 to-dark-950'
      } animate-gradient`} />
      <div className="absolute inset-0 border border-shock/15 rounded-2xl" />

      <div className="relative p-5 sm:p-8">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <div className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
              isDramatic ? 'bg-shock/20' : 'bg-shock/15'
            }`}>
              {isDramatic ? (
                <Flame className="h-4 w-4 text-shock" />
              ) : (
                <Zap className="h-4 w-4 text-shock" />
              )}
            </div>
            <div>
              <span className="text-shock text-sm font-bold uppercase tracking-wider">
                {isDramatic ? '🔥 Biggest Market Shock' : isModerate ? '⚡ Biggest Move Today' : '📊 Top Mover'}
              </span>
            </div>
          </div>
          <ShareMenu
            onShare={handleShare}
            shareState={shareState}
          />
        </div>

        <Link to={`/asset/${move.id}`} className="block">
          {/* Asset + Price — stacked on mobile, side by side on desktop */}
          <div className="mb-5 sm:mb-6">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xl sm:text-3xl font-bold text-white">
                {move.name}
              </h2>
              <span className="text-dark-400 text-base sm:text-lg font-mono">
                {move.symbol}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <span className="text-3xl sm:text-4xl font-bold text-white font-mono tracking-tight">
                {move.isYield ? `${move.price?.toFixed(3)}%` : `$${formatPrice(move.price)}`}
              </span>
              <span
                className={`flex items-center gap-1 text-xl sm:text-2xl font-bold font-mono ${
                  isUp ? 'text-gain' : 'text-loss'
                }`}
              >
                {isUp ? (
                  <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
                ) : (
                  <ArrowDownRight className="h-5 w-5 sm:h-6 sm:w-6" />
                )}
                {changeStr}
              </span>
            </div>
          </div>

          {move.shortWhy && (
            <p className="text-sm sm:text-lg text-dark-200 leading-relaxed mb-4 max-w-3xl">
              {move.shortWhy}
            </p>
          )}

          {move.whatItMeans && (
            <div className="rounded-xl bg-dark-800/40 border border-white/5 p-3.5 sm:p-4 mb-4 max-w-3xl">
              <p className="text-[10px] sm:text-xs font-medium text-dark-400 uppercase tracking-wider mb-1 sm:mb-1.5">
                What it means for you
              </p>
              <p className="text-xs sm:text-base text-dark-200 leading-relaxed">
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

        {/* Watermark */}
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] text-dark-500 font-mono">whydidthemarketmove.com</span>
          <span className="text-[10px] text-dark-500">Not financial advice</span>
        </div>
      </div>
    </div>
  )
}
