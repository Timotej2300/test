'use client'

import { useRef, useState } from 'react'
import type { Article, Category } from '@/types/database'
import { ArticleContent } from '@/components/article-content'
import { isRedirectError } from '@/lib/is-redirect-error'
import { ImageUpload } from '@/components/admin/image-upload'

const toolbarItems: { label: string; before: string; after?: string; block?: boolean }[] = [
  { label: 'H2', before: '## ' },
  { label: 'H3', before: '### ' },
  { label: 'Tučné', before: '**', after: '**' },
  { label: 'Kurzíva', before: '_', after: '_' },
  { label: 'Odkaz', before: '[', after: '](https://)' },
  { label: 'Seznam', before: '- ' },
  { label: 'Citace', before: '> ' },
  { label: 'Kód', before: '`', after: '`' },
  { label: 'Příkaz', before: '\n```mc\n/spawn\n```\n' },
  { label: 'Tabulka', before: '\n| Sloupec 1 | Sloupec 2 |\n| --- | --- |\n| hodnota | hodnota |\n' },
  { label: 'Obrázek', before: '![popis](https://)' }
]

export function ArticleForm({
  article,
  categories,
  defaultCategoryId,
  defaultTags = '',
  action
}: {
  article?: Article
  categories: Category[]
  defaultCategoryId?: string
  defaultTags?: string
  action: (formData: FormData) => Promise<void>
}) {
  const [content, setContent] = useState(article?.content ?? '')
  const [preview, setPreview] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function insert(before: string, after = '') {
    const el = textareaRef.current
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = content.slice(start, end)
    const next = content.slice(0, start) + before + selected + after + content.slice(end)
    setContent(next)
    requestAnimationFrame(() => {
      el.focus()
      el.selectionStart = el.selectionEnd = start + before.length + selected.length
    })
  }

  async function handleSubmit(formData: FormData) {
    setError(null)
    setPending(true)
    formData.set('content', content)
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
          <input name="title" defaultValue={article?.title} required className="input" placeholder="Jak se připojit na server" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Slug (URL)</label>
          <input name="slug" defaultValue={article?.slug} className="input" placeholder="ponecháno prázdné = automaticky" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Krátký popis</label>
        <input name="description" defaultValue={article?.description ?? ''} className="input" placeholder="Zobrazí se v seznamech a náhledech" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Kategorie</label>
          <select name="category_id" defaultValue={article?.category_id ?? defaultCategoryId} required className="input">
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Ikona (emoji)</label>
          <input name="icon" defaultValue={article?.icon ?? ''} className="input" placeholder="📄" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Pořadí</label>
          <input name="sort_order" type="number" defaultValue={article?.sort_order ?? 0} className="input" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Tagy</label>
        <input name="tags" defaultValue={defaultTags} className="input" placeholder="pvp, obchod, začátečník (odděl čárkou)" />
      </div>

      <ImageUpload name="image" defaultValue={article?.image ?? ''} />

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-sm font-medium text-slate-600 dark:text-slate-300">Obsah (Markdown)</label>
          <button type="button" onClick={() => setPreview((p) => !p)} className="text-xs text-aqua-600 hover:underline dark:text-aqua-400">
            {preview ? 'Zpět na editor' : 'Náhled'}
          </button>
        </div>

        {!preview && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {toolbarItems.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => insert(t.before, t.after)}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-600 transition-colors hover:border-aqua-400 hover:text-aqua-700 dark:border-white/10 dark:text-slate-300"
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        {preview ? (
          <div className="card min-h-[300px] p-5">
            <ArticleContent content={content} />
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={16}
            className="input font-mono text-sm leading-relaxed"
            placeholder={'## Nadpis\n\nText článku...\n\n```mc\n/spawn\n```'}
          />
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <input type="checkbox" name="published" defaultChecked={article?.published ?? false} className="h-4 w-4 rounded accent-aqua-500" />
        Publikováno
      </label>

      <div className="flex gap-3">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? 'Ukládám...' : 'Uložit'}
        </button>
      </div>
    </form>
  )
}
