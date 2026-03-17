import { useRef } from 'react'
import { Timer, Share2, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { formatPrice } from '../utils/helpers'
import { useShare } from '../utils/share'

export default function MarketSummaryStrip({ assets }) {
  const stripRef = useRef(null)
  const { shareSummary, shareState } = useShare()

  if (!assets || assets.length === 0) return null

  const assetsWithData = assets.filter((a) => a.hasData)
  const upCount = assetsWithData.filter((a) => a.direction === 'up').length
  const downCount = assetsWithData.length - upCount

  return (
    <div ref={stripRef} className="rounded-2xl glass overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between px-5 sm:px-6 pt-5 sm:pt-6 pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15">
            <Timer className="h-5 w-5 text-accent-bright" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white">
              Markets in 30 Seconds
            </h2>
            <p className="text-xs text-dark-400">
              {upCount} up · {downCount} down · {assetsWithData.length} tracked
            </p>
          </div>
        </div>
        <button
          onClick={() => shareSummary({ element: stripRef.current, assets })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all text-xs font-medium"
        >
          <Share2 className="h-3.5 w-3.5" />
          {shareState === 'copied' ? 'Copied!' : shareState === 'done' ? 'Shared!' : 'Share'}
        </button>
      </div>

      {/* Asset grid — responsive: 2 cols mobile, 4 cols desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/5">
        {assetsWithData.map((asset) => {
          const isUp = asset.direction === 'up'
          return (
            <div
              key={asset.id}
              className="flex items-center gap-3 px-4 sm:px-5 py-3.5 bg-dark-950 hover:bg-dark-900/50 transition-colors"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  isUp ? 'bg-gain/10 text-gain' : 'bg-loss/10 text-loss'
                }`}
              >
                {asset.symbol.slice(0, 3)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white truncate">
                  {asset.name}
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-dark-300 font-mono">
                    {asset.isYield
                      ? `${asset.price?.toFixed(3)}%`
                      : `$${formatPrice(asset.price)}`}
                  </span>
                  <span
                    className={`flex items-center text-xs font-bold font-mono ${
                      isUp ? 'text-gain' : 'text-loss'
                    }`}
                  >
                    {isUp ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {asset.changePercent >= 0 ? '+' : ''}
                    {asset.changePercent?.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Watermark footer for share images */}
      <div className="px-5 py-2.5 flex items-center justify-between bg-dark-900/30">
        <span className="text-[10px] text-dark-500">
          whydidthemarketmove.com
        </span>
        <span className="text-[10px] text-dark-500">
          Not financial advice
        </span>
      </div>
    </div>
  )
}
