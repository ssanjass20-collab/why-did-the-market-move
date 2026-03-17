import { useState, useCallback } from 'react'
import html2canvas from 'html2canvas-pro'

/**
 * Sharing utilities optimized for virality.
 * Supports: Native Web Share, Twitter/X, Telegram, clipboard, image download.
 */

const SITE_URL = typeof window !== 'undefined' ? window.location.origin : ''
const SITE_NAME = 'Why Did The Market Move?'

/**
 * Capture a DOM element as a PNG blob.
 */
export async function captureAsImage(element, options = {}) {
  if (!element) return null

  const {
    scale = 2,
    padding = 32,
    width = null, // null = auto from element
    backgroundColor = '#0a0a0f',
  } = options

  try {
    const canvas = await html2canvas(element, {
      backgroundColor,
      scale,
      useCORS: true,
      logging: false,
      // Add padding around the capture
      x: -padding,
      y: -padding,
      width: (width || element.offsetWidth) + padding * 2,
      height: element.offsetHeight + padding * 2,
      scrollX: 0,
      scrollY: -window.scrollY,
    })

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0)
    })
  } catch (err) {
    console.error('Image capture failed:', err)
    return null
  }
}

/**
 * Download a blob as a file.
 */
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

/**
 * Build share text for a market move.
 */
export function buildShareText(move) {
  const direction = move.direction === 'up' ? '📈' : '📉'
  const changeStr = move.changePercent !== null
    ? `${move.changePercent >= 0 ? '+' : ''}${move.changePercent.toFixed(2)}%`
    : ''

  const why = move.shortWhy
    ? `\n\n${move.shortWhy.length > 120 ? move.shortWhy.slice(0, 117) + '...' : move.shortWhy}`
    : ''

  return `${direction} ${move.name} (${move.symbol}) ${changeStr}${why}\n\n${SITE_NAME}\n${SITE_URL}`
}

/**
 * Build share text for daily summary.
 */
export function buildDailySummaryShareText(assets) {
  const lines = assets
    .filter((a) => a.hasData)
    .map((a) => {
      const emoji = a.direction === 'up' ? '🟢' : '🔴'
      const change = `${a.changePercent >= 0 ? '+' : ''}${a.changePercent?.toFixed(2)}%`
      return `${emoji} ${a.symbol} ${change}`
    })
    .join('\n')

  return `📊 Markets Today\n\n${lines}\n\n${SITE_NAME}\n${SITE_URL}`
}

/**
 * Share via native Web Share API (mobile-first).
 */
export async function shareNative({ text, title, url, imageBlob }) {
  if (!navigator.share) return false

  try {
    const shareData = { title: title || SITE_NAME, text, url }

    // Try sharing with image file if supported
    if (imageBlob && navigator.canShare) {
      const file = new File([imageBlob], 'market-move.png', { type: 'image/png' })
      const withFile = { ...shareData, files: [file] }
      if (navigator.canShare(withFile)) {
        await navigator.share(withFile)
        return true
      }
    }

    await navigator.share(shareData)
    return true
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.warn('Native share failed:', err)
    }
    return false
  }
}

/**
 * Share to Twitter/X.
 */
export function shareToTwitter(text) {
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
  window.open(url, '_blank', 'width=550,height=420,noopener')
}

/**
 * Share to Telegram.
 */
export function shareToTelegram(text) {
  const url = `https://t.me/share/url?url=${encodeURIComponent(SITE_URL)}&text=${encodeURIComponent(text)}`
  window.open(url, '_blank', 'noopener')
}

/**
 * Copy text to clipboard.
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    return true
  }
}

/**
 * React hook for share actions with feedback state.
 */
export function useShare() {
  const [shareState, setShareState] = useState('idle') // idle | sharing | copied | done | error

  const share = useCallback(async ({ element, move, mode = 'auto' }) => {
    setShareState('sharing')

    try {
      const text = buildShareText(move)

      if (mode === 'twitter') {
        shareToTwitter(text)
        setShareState('done')
      } else if (mode === 'telegram') {
        shareToTelegram(text)
        setShareState('done')
      } else if (mode === 'copy') {
        await copyToClipboard(text)
        setShareState('copied')
      } else if (mode === 'image') {
        const blob = await captureAsImage(element)
        if (blob) {
          downloadBlob(blob, `${move.symbol}-market-move.png`)
          setShareState('done')
        } else {
          setShareState('error')
        }
      } else {
        // Auto: try native first, fall back to copy
        const imageBlob = element ? await captureAsImage(element) : null
        const shared = await shareNative({ text, imageBlob })
        if (!shared) {
          await copyToClipboard(text)
          setShareState('copied')
        } else {
          setShareState('done')
        }
      }
    } catch (err) {
      console.error('Share failed:', err)
      setShareState('error')
    }

    // Reset after 2 seconds
    setTimeout(() => setShareState('idle'), 2000)
  }, [])

  const shareSummary = useCallback(async ({ element, assets }) => {
    setShareState('sharing')
    try {
      const text = buildDailySummaryShareText(assets)
      const imageBlob = element ? await captureAsImage(element) : null
      const shared = await shareNative({ text, title: 'Markets Today', imageBlob })
      if (!shared) {
        await copyToClipboard(text)
        setShareState('copied')
      } else {
        setShareState('done')
      }
    } catch {
      setShareState('error')
    }
    setTimeout(() => setShareState('idle'), 2000)
  }, [])

  return { share, shareSummary, shareState }
}
