import { useState, useRef, useEffect } from 'react'
import { Share2, Twitter, Send, Copy, Download, Check, X } from 'lucide-react'

/**
 * Share dropdown menu with platform-specific options.
 * Twitter/X, Telegram, Copy link, Download image.
 */
export default function ShareMenu({ onShare, shareState, compact = false }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('touchstart', handler)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('touchstart', handler)
    }
  }, [open])

  // Close after successful share
  useEffect(() => {
    if (shareState === 'copied' || shareState === 'done') {
      setTimeout(() => setOpen(false), 1500)
    }
  }, [shareState])

  const buttonLabel =
    shareState === 'copied' ? 'Copied!' :
    shareState === 'done' ? 'Shared!' :
    shareState === 'sharing' ? '...' :
    null

  const handleOption = (mode) => {
    onShare(mode)
  }

  if (compact) {
    return (
      <div ref={menuRef} className="relative">
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setOpen(!open)
          }}
          className="p-1.5 rounded-lg text-dark-500 hover:text-white hover:bg-white/10 transition-all"
          title="Share"
        >
          {shareState === 'copied' || shareState === 'done' ? (
            <Check className="h-3.5 w-3.5 text-gain" />
          ) : (
            <Share2 className="h-3.5 w-3.5" />
          )}
        </button>

        {open && (
          <div className="absolute right-0 top-full mt-1 z-50 w-48 rounded-xl glass border border-white/10 shadow-2xl shadow-black/50 overflow-hidden animate-fade-in">
            <ShareOptions onSelect={handleOption} onClose={() => setOpen(false)} />
          </div>
        )}
      </div>
    )
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setOpen(!open)
        }}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all text-xs font-medium"
      >
        {shareState === 'copied' || shareState === 'done' ? (
          <Check className="h-3.5 w-3.5 text-gain" />
        ) : (
          <Share2 className="h-3.5 w-3.5" />
        )}
        {buttonLabel || 'Share'}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 z-50 w-52 rounded-xl glass border border-white/10 shadow-2xl shadow-black/50 overflow-hidden animate-fade-in">
          <ShareOptions onSelect={handleOption} onClose={() => setOpen(false)} />
        </div>
      )}
    </div>
  )
}

function ShareOptions({ onSelect, onClose }) {
  const options = [
    { mode: 'auto', icon: Share2, label: 'Share...', sublabel: 'Native share' },
    { mode: 'twitter', icon: Twitter, label: 'Twitter / X', sublabel: 'Post with text' },
    { mode: 'telegram', icon: Send, label: 'Telegram', sublabel: 'Send to chat' },
    { mode: 'copy', icon: Copy, label: 'Copy text', sublabel: 'Paste anywhere' },
    { mode: 'image', icon: Download, label: 'Save image', sublabel: 'For Instagram / Stories' },
  ]

  return (
    <div className="py-1">
      <div className="px-3 py-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-dark-400 uppercase tracking-wider">Share to</span>
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClose() }}
          className="p-1 rounded text-dark-500 hover:text-white"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
      {options.map(({ mode, icon: Icon, label, sublabel }) => (
        <button
          key={mode}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onSelect(mode)
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-white/5 transition-colors text-left"
        >
          <Icon className="h-4 w-4 text-dark-300 shrink-0" />
          <div>
            <p className="text-sm text-white font-medium">{label}</p>
            <p className="text-[10px] text-dark-500">{sublabel}</p>
          </div>
        </button>
      ))}
    </div>
  )
}
