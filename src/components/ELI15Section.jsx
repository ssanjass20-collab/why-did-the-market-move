import { Brain } from 'lucide-react'

export default function ELI15Section({ summary }) {
  return (
    <div className="rounded-2xl glass overflow-hidden animate-fade-in-up">
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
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
        <p className="text-base sm:text-lg text-dark-200 leading-relaxed">
          {summary}
        </p>
      </div>
    </div>
  )
}
