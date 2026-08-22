'use client'

import { useTransition } from 'react'

export function PublishToggle({
  id,
  published,
  action
}: {
  id: string
  published: boolean
  action: (id: string, published: boolean) => Promise<void>
}) {
  const [pending, startTransition] = useTransition()

  return (
    <button
      onClick={() => startTransition(() => action(id, !published))}
      disabled={pending}
      className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
        published
          ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-950/40'
          : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-white/5'
      }`}
    >
      {published ? 'Publikováno' : 'Skryto'}
    </button>
  )
}
