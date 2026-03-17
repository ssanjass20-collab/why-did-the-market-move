import { Brain, Sparkles } from 'lucide-react'

export default function ELI15Section({ summary, source }) {
  return (
    <div className="rounded-2xl glass overflow-hidden animate-fade-in-up">
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15">
              <Brain className="h-5 w-5 text-accent-bright" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                Explain Like I'm 15
              </h2>
              <p className="text-xs text-dark-400">
                Today's market in plain English
              </p>
            </div>
          </div>
          {source && (
            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {source === 'ai' ? (
                <>
                  <Sparkles className="h-3 w-3 text-accent-bright" />
                  <span className="text-[10px] font-medium text-dark-300">AI generated</span>
                </>
              ) : (
                <span className="text-[10px] font-medium text-dark-400">Editorial</span>
              )}
            </div>
          )}
        </div>
        <p className="text-base sm:text-lg text-dark-200 leading-relaxed">
          {summary}
        </p>
      </div>
    </div>
  )
}
