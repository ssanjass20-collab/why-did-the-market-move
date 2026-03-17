export default function ConfidenceBadge({ level }) {
  const styles = {
    high: 'bg-high/15 text-high border-high/20',
    medium: 'bg-medium/15 text-medium border-medium/20',
    low: 'bg-low/15 text-low border-low/20',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
        styles[level] || styles.medium
      }`}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {level} confidence
    </span>
  )
}
