import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { PublishToggle } from '@/components/admin/publish-toggle'
import { togglePublish } from '@/lib/actions/articles'

interface Props {
  searchParams: { q?: string; category?: string; status?: string }
}

export default async function ArticlesPage({ searchParams }: Props) {
  const supabase = createClient()

  const { data: categories } = await supabase.from('categories').select('id, name').order('sort_order')

  let query = supabase
    .from('articles')
    .select('*, categories(id, name)')
    .order('updated_at', { ascending: false })

  if (searchParams.q) {
    query = query.or(`title.ilike.%${searchParams.q}%,description.ilike.%${searchParams.q}%`)
  }
  if (searchParams.category) {
    query = query.eq('category_id', searchParams.category)
  }
  if (searchParams.status === 'published') query = query.eq('published', true)
  if (searchParams.status === 'draft') query = query.eq('published', false)

  const { data: articles } = await query

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Články</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Všechny články napříč kategoriemi.</p>
        </div>
        <Link href="/admin/articles/new" className="btn-primary">
          + Vytvořit článek
        </Link>
      </div>

      <form className="card flex flex-wrap items-center gap-3 p-4">
        <input name="q" defaultValue={searchParams.q} placeholder="Hledat článek..." className="input max-w-xs" />
        <select name="category" defaultValue={searchParams.category ?? ''} className="input max-w-[200px]">
          <option value="">Všechny kategorie</option>
          {(categories ?? []).map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select name="status" defaultValue={searchParams.status ?? ''} className="input max-w-[180px]">
          <option value="">Všechny stavy</option>
          <option value="published">Publikované</option>
          <option value="draft">Nepublikované</option>
        </select>
        <button type="submit" className="btn-secondary">
          Filtrovat
        </button>
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400 dark:border-white/10">
              <th className="px-4 py-3">Název</th>
              <th className="px-4 py-3">Kategorie</th>
              <th className="px-4 py-3">Stav</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {(articles ?? []).map((a: any) => (
              <tr key={a.id}>
                <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{a.title}</td>
                <td className="px-4 py-3 text-slate-500">{a.categories?.name ?? '—'}</td>
                <td className="px-4 py-3">
                  <PublishToggle id={a.id} published={a.published} action={togglePublish} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/articles/${a.id}`} className="text-aqua-600 hover:underline dark:text-aqua-400">
                    Upravit
                  </Link>
                </td>
              </tr>
            ))}
            {(articles ?? []).length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                  Žádné články neodpovídají filtru.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
