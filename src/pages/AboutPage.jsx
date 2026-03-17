import { Link } from 'react-router-dom'
import {
  TrendingUp,
  Zap,
  Brain,
  Share2,
  ArrowRight,
  Clock,
  Shield,
  Eye,
} from 'lucide-react'

export default function AboutPage() {
  const steps = [
    {
      icon: <Eye className="h-5 w-5" />,
      title: 'We scan everything',
      desc: 'News, earnings, economic data, social sentiment — we process thousands of signals across global markets.',
    },
    {
      icon: <Brain className="h-5 w-5" />,
      title: 'We distill it',
      desc: "Our analysis extracts the 'why' behind every move and translates Wall Street jargon into plain English.",
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: 'You get the answer',
      desc: 'Open the app. See the moves. Understand why. Share with friends. All in under 30 seconds.',
    },
  ]

  const features = [
    {
      icon: <Clock className="h-5 w-5" />,
      title: '30-Second Summaries',
      desc: 'No fluff. No paywall. Just the moves that matter and why they happened.',
    },
    {
      icon: <Brain className="h-5 w-5" />,
      title: 'ELI15 Explanations',
      desc: "Every move explained like you're 15. No MBA required.",
    },
    {
      icon: <Share2 className="h-5 w-5" />,
      title: 'Share-Ready Cards',
      desc: 'One tap to export any move as a beautiful image for social media.',
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: 'No Sign-Up Required',
      desc: 'Just open and read. No accounts, no tracking, no nonsense.',
    },
  ]

  return (
    <div className="max-w-3xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-accent to-accent-bright shadow-lg shadow-accent/20 mb-6">
          <TrendingUp className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
          Markets move.
          <br />
          <span className="text-accent-bright">We explain why.</span>
        </h1>
        <p className="text-lg text-dark-300 max-w-xl mx-auto leading-relaxed">
          The simplest way to understand what happened in the markets today.
          Built for everyone — not just Wall Street.
        </p>
      </div>

      {/* Who it's for */}
      <div className="rounded-2xl glass p-6 sm:p-8 mb-12 animate-fade-in-up">
        <h2 className="text-xl font-bold text-white mb-4">
          Built for real people
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            '🧑‍💻 Retail investors who want clarity',
            '₿ Crypto users tracking market moves',
            '🎓 Beginners learning how markets work',
            '📱 Anyone who wants the TL;DR of today',
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl bg-dark-800/40 border border-white/5 p-3.5 text-sm text-dark-200"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-6 animate-fade-in">
          How it works
        </h2>
        <div className="space-y-4">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 rounded-2xl glass p-5 sm:p-6 animate-fade-in-up opacity-0 stagger-${i + 1}`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-bright">
                {step.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-dark-500 uppercase tracking-wider">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-dark-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-6 animate-fade-in">
          What you get
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feat, i) => (
            <div
              key={i}
              className={`rounded-2xl glass p-5 animate-fade-in-up opacity-0 stagger-${i + 1}`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-dark-700 text-dark-300 mb-3">
                {feat.icon}
              </div>
              <h3 className="text-sm font-semibold text-white mb-1">
                {feat.title}
              </h3>
              <p className="text-xs text-dark-400 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-8 animate-fade-in">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-accent to-accent-bright text-white font-semibold hover:shadow-lg hover:shadow-accent/25 transition-all"
        >
          See today's moves
          <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="text-dark-500 text-xs mt-3">
          Free. No sign-up. Updated daily.
        </p>
      </div>
    </div>
  )
}
