import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { CollapsibleReorder } from '@/components/admin/collapsible-reorder'
import { reorderCategories } from '@/lib/actions/categories'

export default async function CategoriesPage() {
  const supabase = createClient()
  const { data: categories } = await supabase
    .from('categories')
    .select('*, articles(count)')
    .order('sort_order', { ascending: true })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Kategorie</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Spravuj strukturu Wiki.</p>
        </div>
        <Link href="/admin/categories/new" className="btn-primary">
          + Vytvořit kategorii
        </Link>
      </div>

      <CollapsibleReorder
        items={(categories ?? []).map((c: any) => ({ id: c.id, label: `${c.icon || '📁'} ${c.name}` }))}
        action={reorderCategories}
      />

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400 dark:border-white/10">
              <th className="px-4 py-3">Název</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Články</th>
              <th className="px-4 py-3">Pořadí</th>
              <th className="px-4 py-3">Viditelnost</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {(categories ?? []).map((c: any) => (
              <tr key={c.id}>
                <td className="px-4 py-3">
                  <span className="mr-2">{c.icon || '📁'}</span>
                  <span className="font-medium text-slate-800 dark:text-slate-100">{c.name}</span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{c.slug}</td>
                <td className="px-4 py-3 text-slate-500">{c.articles?.[0]?.count ?? 0}</td>
                <td className="px-4 py-3 text-slate-500">{c.sort_order}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${c.visible ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40' : 'bg-slate-100 text-slate-500 dark:bg-white/5'}`}>
                    {c.visible ? 'Zobrazeno' : 'Skryto'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/categories/${c.id}`} className="text-aqua-600 hover:underline dark:text-aqua-400">
                    Spravovat
                  </Link>
                </td>
              </tr>
            ))}
            {(categories ?? []).length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                  Zatím žádné kategorie. Vytvoř první pomocí tlačítka výše.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
