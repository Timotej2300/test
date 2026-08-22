'use client'

import { useState, useTransition } from 'react'

export function DeleteButton({
  id,
  action,
  label = 'Smazat',
  confirmText = 'Opravdu smazat?'
}: {
  id: string
  action: (id: string) => Promise<void>
  label?: string
  confirmText?: string
}) {
  const [pending, startTransition] = useTransition()
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2 text-xs">
        <span className="text-slate-500">{confirmText}</span>
        <button
          onClick={() => startTransition(() => action(id))}
          disabled={pending}
          className="font-medium text-red-600 hover:underline"
        >
          {pending ? 'Mažu...' : 'Ano, smazat'}
        </button>
        <button onClick={() => setConfirming(false)} className="text-slate-400 hover:underline">
          Zrušit
        </button>
      </span>
    )
  }

  return (
    <button onClick={() => setConfirming(true)} className="text-red-600 hover:underline">
      {label}
    </button>
  )
}
