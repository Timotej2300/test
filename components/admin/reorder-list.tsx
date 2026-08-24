'use client'

import { useState, useTransition } from 'react'
import { cn } from '@/lib/utils'

interface Item {
  id: string
  label: string
  meta?: string
}

export function ReorderList({
  items,
  action
}: {
  items: Item[]
  action: (orderedIds: string[]) => Promise<void>
}) {
  const [order, setOrder] = useState(items)
  const [dragId, setDragId] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const [saved, setSaved] = useState(false)

  function handleDrop(targetId: string) {
    if (!dragId || dragId === targetId) return
    const next = [...order]
    const fromIndex = next.findIndex((i) => i.id === dragId)
    const toIndex = next.findIndex((i) => i.id === targetId)
    const [moved] = next.splice(fromIndex, 1)
    next.splice(toIndex, 0, moved)
    setOrder(next)
    setDragId(null)
    startTransition(async () => {
      await action(next.map((i) => i.id))
      setSaved(true)
      setTimeout(() => setSaved(false), 1500)
    })
  }

  return (
    <div className="flex flex-col gap-2">
      {order.map((item) => (
        <div
          key={item.id}
          draggable
          onDragStart={() => setDragId(item.id)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(item.id)}
          className={cn(
            'flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm transition-opacity dark:border-white/10 dark:bg-white/5',
            dragId === item.id && 'opacity-40'
          )}
        >
          <span className="cursor-grab text-slate-400" aria-hidden>
            ⠿
          </span>
          <span className="flex-1 font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
          {item.meta && <span className="text-xs text-slate-400">{item.meta}</span>}
        </div>
      ))}
      <p className="mt-1 text-xs text-slate-400">
        Přetáhni řádky pro změnu pořadí. {pending && 'Ukládám...'} {saved && 'Uloženo.'}
      </p>
    </div>
  )
}
