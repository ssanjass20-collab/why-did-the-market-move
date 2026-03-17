export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl glass p-5 animate-pulse"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-dark-700" />
            <div className="space-y-2">
              <div className="h-4 w-24 rounded bg-dark-700" />
              <div className="h-3 w-16 rounded bg-dark-700" />
            </div>
          </div>
          <div className="h-7 w-32 rounded bg-dark-700 mb-3" />
          <div className="space-y-2 mb-3">
            <div className="h-3 w-full rounded bg-dark-700" />
            <div className="h-3 w-3/4 rounded bg-dark-700" />
          </div>
          <div className="h-16 rounded-lg bg-dark-800 mb-3" />
          <div className="h-5 w-28 rounded-full bg-dark-700" />
        </div>
      ))}
    </div>
  )
}
