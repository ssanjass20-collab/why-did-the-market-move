import { AlertTriangle, RefreshCw } from 'lucide-react'

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-2xl glass p-8 sm:p-12 text-center animate-fade-in">
      <div className="flex justify-center mb-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-loss/10">
          <AlertTriangle className="h-7 w-7 text-loss" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">
        Couldn't load market data
      </h3>
      <p className="text-sm text-dark-400 max-w-md mx-auto mb-6">
        {message || 'Something went wrong while fetching live prices. This usually resolves in a few seconds.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-white font-medium text-sm hover:bg-white/15 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      )}
    </div>
  )
}
