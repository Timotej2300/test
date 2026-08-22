'use client'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="crafting-grid flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="text-6xl">⚠️</span>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Něco se pokazilo</h1>
      <p className="max-w-sm text-slate-500 dark:text-slate-400">
        Při načítání stránky došlo k neočekávané chybě. Zkus to prosím znovu.
      </p>
      <button onClick={reset} className="btn-primary mt-2">
        Zkusit znovu
      </button>
    </div>
  )
}
