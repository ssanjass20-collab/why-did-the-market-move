import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="text-center py-20 animate-fade-in">
      <p className="text-6xl mb-4">📉</p>
      <h1 className="text-3xl font-bold text-white mb-2">404 — Page not found</h1>
      <p className="text-dark-400 mb-8 max-w-md mx-auto">
        This page doesn't exist. Maybe the market moved it somewhere else.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent/15 text-accent-bright hover:bg-accent/25 transition-colors font-medium text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to today's moves
      </Link>
    </div>
  )
}
