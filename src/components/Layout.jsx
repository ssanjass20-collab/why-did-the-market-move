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
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-bright shadow-lg shadow-accent/20">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white leading-tight tracking-tight">
                  Why Did The
                </span>
                <span className="text-sm font-bold text-accent-bright leading-tight tracking-tight">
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
              className="sm:hidden p-2 text-dark-300 hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="sm:hidden border-t border-white/5 animate-fade-in">
            <nav className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === to
                      ? 'text-white bg-white/10'
                      : 'text-dark-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-dark-400 text-sm">
              <TrendingUp className="h-4 w-4" />
              <span>Why Did The Market Move?</span>
            </div>
            <p className="text-dark-500 text-xs">
              Not financial advice. Data for educational purposes only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
