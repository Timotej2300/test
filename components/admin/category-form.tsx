'use client'

import { useState } from 'react'
import type { Category } from '@/types/database'
import { isRedirectError } from '@/lib/is-redirect-error'
import { ImageUpload } from '@/components/admin/image-upload'

export function CategoryForm({
  category,
  action
}: {
  category?: Category
  action: (formData: FormData) => Promise<void>
}) {
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(formData: FormData) {
    setError(null)
    setPending(true)
    try {
      await action(formData)
    } catch (e: any) {
      if (isRedirectError(e)) throw e
      setError(e.message || 'Něco se pokazilo')
    } finally {
      setPending(false)
    }
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Název</label>
          <input name="name" defaultValue={category?.name} required className="input" placeholder="Discord pomoc" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Slug (URL)</label>
          <input name="slug" defaultValue={category?.slug} className="input" placeholder="ponecháno prázdné = automaticky" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Popis</label>
        <textarea name="description" defaultValue={category?.description ?? ''} rows={3} className="input" placeholder="Krátký popis kategorie" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Ikona (emoji)</label>
          <input name="icon" defaultValue={category?.icon ?? ''} className="input" placeholder="💬" />
        </div>
        <div className="sm:col-span-2">
          <ImageUpload name="image" defaultValue={category?.image ?? ''} />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Pořadí</label>
        <input name="sort_order" type="number" defaultValue={category?.sort_order ?? 0} className="input" />
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <input type="checkbox" name="visible" defaultChecked={category?.visible ?? true} className="h-4 w-4 rounded accent-aqua-500" />
        Viditelnost (zobrazit na veřejné Wiki)
      </label>

      <div className="flex gap-3">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? 'Ukládám...' : 'Uložit'}
        </button>
      </div>
    </form>
  )
}
