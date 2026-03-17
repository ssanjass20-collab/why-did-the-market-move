import html2canvas from 'html2canvas-pro'

export async function shareAsImage(element, filename = 'market-move.png') {
  if (!element) return

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#0a0a0f',
      scale: 2,
      useCORS: true,
      logging: false,
    })

    const link = document.createElement('a')
    link.download = filename
    link.href = canvas.toDataURL('image/png')
    link.click()
  } catch (err) {
    console.error('Failed to capture image:', err)
  }
}

export function formatPrice(price) {
  if (price >= 10000) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }
  return price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function formatChange(change) {
  const sign = change >= 0 ? '+' : ''
  return `${sign}${change.toFixed(1)}%`
}

export function getCategoryLabel(category) {
  const labels = {
    crypto: 'Crypto',
    stock: 'Stock',
    index: 'Index',
    commodity: 'Commodity',
  }
  return labels[category] || category
}

export function getCategoryIcon(category) {
  const icons = {
    crypto: '₿',
    stock: '📈',
    index: '🏛️',
    commodity: '🛢️',
  }
  return icons[category] || '📊'
}
