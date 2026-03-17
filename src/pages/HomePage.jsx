import { Clock, TrendingUp } from 'lucide-react'
import { marketMoves, mainShock, eli15Summary, marketDate, lastUpdated } from '../data/mockData'
import ShockCard from '../components/ShockCard'
import MoveCard from '../components/MoveCard'
import ELI15Section from '../components/ELI15Section'

export default function HomePage() {
  const otherMoves = marketMoves.filter((m) => !m.isShock)

  return (
    <div className="space-y-10">
      {/* Page header */}
      <div className="animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-2">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
              Market move explanation (last 24 hours)
            </h1>
            <p className="text-dark-300 text-base sm:text-lg">
              Understand why major markets moved in the past 24 hours.
            </p>
          </div>
          <div className="flex items-center gap-2 text-dark-400 text-sm">
            <Clock className="h-4 w-4" />
            <span>{marketDate} · Updated {lastUpdated}</span>
          </div>
        </div>
      </div>

      {/* Main shock */}
      <section>
        <ShockCard move={mainShock} />
      </section>

      {/* ELI15 */}
      <section>
        <ELI15Section summary={eli15Summary} />
      </section>

      {/* Other moves */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-5 w-5 text-dark-400" />
          <h2 className="text-xl font-bold text-white">Moves in the Last 24 Hours</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {otherMoves.map((move, i) => (
            <MoveCard key={move.id} move={move} index={i} />
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="text-center py-6 animate-fade-in">
        <p className="text-dark-500 text-xs max-w-lg mx-auto">
          This is not financial advice. Market explanations are simplified for
          educational purposes. Always do your own research before making
          investment decisions.
        </p>
      </div>
    </div>
  )
}
