import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Share2, ArrowUpRight, ArrowDownRight, Minus, Sparkles } from 'lucide-react'
import ConfidenceBadge from './ConfidenceBadge'
import CategoryBadge from './CategoryBadge'
import { formatPrice, shareAsImage } from '../utils/helpers'

export default function MoveCard({ move, index = 0 }) {
  const cardRef = useRef(null)
  const isUp = move.direction === 'up'
  const hasData = move.hasData !== false

  const handleShare = (e) => {
    e.preventDefault()
    e.stopPropagation()
    shareAsImage(cardRef.current, `${move.symbol}-move.png`)
  }

  const changeStr = move.changePercent !== null && move.changePercent !== undefined
    ? `${move.changePercent >= 0 ? '+' : ''}${move.changePercent.toFixed(2)}%`
    : '—'

  return (
    <div
      ref={cardRef}
      className={`group relative rounded-2xl glass glass-hover transition-all duration-300 overflow-hidden animate-fade-in-up opacity-0 stagger-${Math.min(index + 1, 6)}`}
    >
      {/* Top accent line */}
      {hasData && (
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] ${
            isUp ? 'bg-gain' : 'bg-loss'
          } opacity-60`}
        />
      )}

      <Link to={`/asset/${move.id}`} className="block p-5">
        {/* Header row */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${
                !hasData
                  ? 'bg-dark-700 text-dark-400'
                  : isUp
                    ? 'bg-gain/10 text-gain'
                    : 'bg-loss/10 text-loss'
              }`}
            >
              {move.symbol.slice(0, 3)}
            </div>
            <div>
              <h3 className="text-white font-semibold text-[15px] leading-tight">
                {move.name}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <CategoryBadge category={move.category} />
              </div>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="p-1.5 rounded-lg text-dark-500 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100"
            title="Share as image"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Price & change */}
        <div className="flex items-baseline gap-2.5 mb-3">
          {hasData ? (
            <>
              <span className="text-xl font-bold text-white font-mono tracking-tight">
                {move.isYield ? `${move.price?.toFixed(3)}%` : `$${formatPrice(move.price)}`}
              </span>
              <span
                className={`flex items-center gap-0.5 text-base font-semibold font-mono ${
                  isUp ? 'text-gain' : 'text-loss'
                }`}
              >
                {isUp ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {changeStr}
              </span>
            </>
          ) : (
            <span className="flex items-center gap-1 text-dark-400 text-sm">
              <Minus className="h-4 w-4" />
              No data available
            </span>
          )}
        </div>

        {/* Why */}
        {move.shortWhy && (
          <p className="text-sm text-dark-200 leading-relaxed mb-3 line-clamp-3">
            {move.shortWhy}
          </p>
        )}

        {/* What it means */}
        {move.whatItMeans && (
          <div className="rounded-lg bg-dark-800/60 border border-white/5 p-3 mb-3">
            <p className="text-[10px] font-semibold text-dark-400 uppercase tracking-wider mb-1">
              What it means for you
            </p>
            <p className="text-[13px] text-dark-200 leading-relaxed line-clamp-2">
              {move.whatItMeans}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {move.confidence && <ConfidenceBadge level={move.confidence} />}
            {move.explanationSource === 'ai' && (
              <span className="inline-flex items-center gap-1 text-[10px] text-dark-400">
                <Sparkles className="h-2.5 w-2.5 text-accent-bright" />
                AI
              </span>
            )}
          </div>
          <span className="text-xs text-dark-500 group-hover:text-accent-bright transition-colors">
            Details →
          </span>
        </div>
      </Link>
    </div>
  )
}
