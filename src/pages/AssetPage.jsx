import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownRight,
  Share2,
  Eye,
  Link2,
  MessageCircle,
} from 'lucide-react'
import { useRef } from 'react'
import { marketMoves } from '../data/mockData'
import ConfidenceBadge from '../components/ConfidenceBadge'
import CategoryBadge from '../components/CategoryBadge'
import { formatPrice, formatChange, shareAsImage } from '../utils/helpers'

export default function AssetPage() {
  const { id } = useParams()
  const cardRef = useRef(null)
  const move = marketMoves.find((m) => m.id === id)

  if (!move) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <h2 className="text-2xl font-bold text-white mb-2">Asset not found</h2>
        <p className="text-dark-400 mb-6">
          This asset doesn't exist or isn't in today's movers.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-accent-bright hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to today's moves
        </Link>
      </div>
    )
  }

  const isUp = move.direction === 'up'

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Back */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-dark-400 hover:text-white transition-colors mb-8 text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to today's moves
      </Link>

      {/* Main card */}
      <div ref={cardRef} className="rounded-2xl glass overflow-hidden mb-8">
        {/* Accent */}
        <div
          className={`h-1 ${isUp ? 'bg-gain' : 'bg-loss'}`}
        />

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <CategoryBadge category={move.category} />
                <ConfidenceBadge level={move.confidence} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {move.name}
              </h1>
              <span className="text-dark-400 font-mono text-lg">
                {move.symbol}
              </span>
            </div>

            <button
              onClick={() =>
                shareAsImage(cardRef.current, `${move.symbol}-detail.png`)
              }
              className="p-2.5 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all"
              title="Share as image"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl sm:text-5xl font-bold text-white font-mono tracking-tight">
              ${formatPrice(move.price)}
            </span>
            <span
              className={`flex items-center gap-1 text-2xl font-bold font-mono ${
                isUp ? 'text-gain' : 'text-loss'
              }`}
            >
              {isUp ? (
                <ArrowUpRight className="h-7 w-7" />
              ) : (
                <ArrowDownRight className="h-7 w-7" />
              )}
              {formatChange(move.change)}
            </span>
          </div>

          {/* Why section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MessageCircle className="h-4 w-4 text-accent-bright" />
                <h3 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">
                  Why it moved
                </h3>
              </div>
              <p className="text-base text-dark-100 leading-relaxed">
                {move.fullExplanation}
              </p>
            </div>

            {/* ELI15 */}
            <div className="rounded-xl bg-accent/8 border border-accent/15 p-5">
              <p className="text-xs font-semibold text-accent-bright uppercase tracking-wider mb-2">
                🧠 Explain Like I'm 15
              </p>
              <p className="text-base text-dark-200 leading-relaxed">
                {move.eli15}
              </p>
            </div>

            {/* What it means */}
            <div className="rounded-xl bg-dark-800/60 border border-white/5 p-5">
              <p className="text-xs font-semibold text-dark-400 uppercase tracking-wider mb-2">
                What it means for you
              </p>
              <p className="text-base text-dark-200 leading-relaxed">
                {move.whatItMeans}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {/* Related assets */}
        <div className="rounded-2xl glass p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Link2 className="h-4 w-4 text-dark-400" />
            <h3 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">
              Related Moves
            </h3>
          </div>
          <div className="space-y-2.5">
            {move.relatedAssets.map((asset, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-dark-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-dark-500" />
                {asset}
              </div>
            ))}
          </div>
        </div>

        {/* What to watch */}
        <div className="rounded-2xl glass p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="h-4 w-4 text-dark-400" />
            <h3 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">
              What to Watch Next
            </h3>
          </div>
          <p className="text-sm text-dark-200 leading-relaxed">
            {move.watchNext}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent/15 text-accent-bright hover:bg-accent/25 transition-colors font-medium text-sm"
        >
          ← See all of today's moves
        </Link>
      </div>
    </div>
  )
}
