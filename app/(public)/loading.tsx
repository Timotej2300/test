export default function Loading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-4 w-40 rounded bg-slate-200 dark:bg-white/10" />
      <div className="h-8 w-72 rounded bg-slate-200 dark:bg-white/10" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card h-32 p-5">
            <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-white/10" />
            <div className="mt-3 h-3 w-full rounded bg-slate-100 dark:bg-white/5" />
            <div className="mt-2 h-3 w-4/5 rounded bg-slate-100 dark:bg-white/5" />
          </div>
        ))}
      </div>
    </div>
  )
}
