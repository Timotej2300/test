'use client'

import { useState } from 'react'
import { ReorderList } from '@/components/admin/reorder-list'

export function CollapsibleReorder({
  items,
  action
}: {
  items: { id: string; label: string; meta?: string }[]
  action: (orderedIds: string[]) => Promise<void>
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="card p-5">
      <button onClick={() => setOpen((v) => !v)} className="text-sm font-medium text-aqua-600 hover:underline dark:text-aqua-400">
        {open ? 'Skrýt úpravu pořadí' : 'Upravit pořadí (přetažením)'}
      </button>
      {open && (
        <div className="mt-4">
          <ReorderList items={items} action={action} />
        </div>
      )}
    </div>
  )
}
