// Re-export share utilities from the new module
export { captureAsImage, downloadBlob, useShare } from './share'

export function formatPrice(price) {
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
    currency: 'Currency',
    bond: 'Bond',
  }
  return labels[category] || category
}

export function getCategoryIcon(category) {
  const icons = {
    crypto: '₿',
    stock: '📈',
    index: '🏛️',
    commodity: '🛢️',
    currency: '💵',
    bond: '📜',
  }
  return icons[category] || '📊'
}

/**
 * Legacy shareAsImage — kept for backward compatibility.
 * Prefer useShare() hook for new code.
 */
export async function shareAsImage(element, filename = 'market-move.png') {
  const blob = await captureAsImage(element)
  if (blob) downloadBlob(blob, filename)
}
