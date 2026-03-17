export default function CategoryBadge({ category }) {
  const styles = {
    crypto: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
    stock: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
    index: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20',
    commodity: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
    currency: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
    bond: 'bg-rose-500/15 text-rose-300 border-rose-500/20',
  }

  const labels = {
    crypto: 'Crypto',
    stock: 'Stock',
    index: 'Index',
    commodity: 'Commodity',
    currency: 'Currency',
    bond: 'Bond',
  }

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider ${
        styles[category] || styles.stock
      }`}
    >
      {labels[category] || category}
    </span>
  )
}
