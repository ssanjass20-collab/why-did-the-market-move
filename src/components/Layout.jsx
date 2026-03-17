import { Link, useLocation } from 'react-router-dom'
import { TrendingUp, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Today' },
    { to: '/about', label: 'About' },
  ]

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Header */}
      <header className="glass sticky top-0 z-50 border-b border-white/5">
        <div className="mx-auto max-w-6xl px-3 sm:px-6">
          <div className="flex h-14 sm:h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group">
              <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-bright shadow-lg shadow-accent/20">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-bold text-white leading-tight tracking-tight">
                  Why Did The
                </span>
                <span className="text-xs sm:text-sm font-bold text-accent-bright leading-tight tracking-tight">
                  Market Move?
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden sm:flex items-center gap-1">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === to
                      ? 'text-white bg-white/10'
                      : 'text-dark-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Mobile menu toggle */}
            <button
              className="sm:hidden p-2.5 -mr-1 text-dark-300 hover:text-white active:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="sm:hidden border-t border-white/5 animate-fade-in">
            <nav className="px-3 py-2 flex flex-col gap-0.5">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === to
                      ? 'text-white bg-white/10'
                      : 'text-dark-300 active:text-white active:bg-white/5'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main content — tighter padding on mobile */}
      <main className="mx-auto max-w-6xl px-3 sm:px-6 py-4 sm:py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-12 sm:mt-16">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-dark-400 text-xs sm:text-sm">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Why Did The Market Move?</span>
            </div>
            <p className="text-dark-500 text-[10px] sm:text-xs">
              Not financial advice. Data for educational purposes only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
