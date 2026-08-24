import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { CategoryForm } from '@/components/admin/category-form'
import { DeleteButton } from '@/components/admin/delete-button'
import { PublishToggle } from '@/components/admin/publish-toggle'
import { CollapsibleReorder } from '@/components/admin/collapsible-reorder'
import { updateCategory, deleteCategory } from '@/lib/actions/categories'
import { deleteArticle, togglePublish, reorderArticles } from '@/lib/actions/articles'

export default async function CategoryDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: category } = await supabase.from('categories').select('*').eq('id', params.id).single()
  if (!category) notFound()

  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .eq('category_id', params.id)
    .order('sort_order', { ascending: true })

  const boundUpdate = updateCategory.bind(null, category.id)
  const boundDelete = deleteCategory.bind(null, category.id)

  return (
    <div className="flex flex-col gap-8">
      <Breadcrumbs items={[{ label: 'Kategorie', href: '/admin/categories' }, { label: category.name }]} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{category.name}</h1>
            <Link href={`/admin/articles/new?category=${category.id}`} className="btn-primary">
              + Přidat článek
            </Link>
          </div>

          <CollapsibleReorder
            items={(articles ?? []).map((a) => ({ id: a.id, label: a.title }))}
            action={reorderArticles}
          />

          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400 dark:border-white/10">
                  <th className="px-4 py-3">Název</th>
                  <th className="px-4 py-3">Pořadí</th>
                  <th className="px-4 py-3">Stav</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {(articles ?? []).map((a) => (
                  <tr key={a.id}>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{a.title}</td>
                    <td className="px-4 py-3 text-slate-500">{a.sort_order}</td>
                    <td className="px-4 py-3">
                      <PublishToggle id={a.id} published={a.published} action={togglePublish} />
                    </td>
                    <td className="space-x-3 px-4 py-3 text-right">
                      <Link href={`/admin/articles/${a.id}`} className="text-aqua-600 hover:underline dark:text-aqua-400">
                        Upravit
                      </Link>
                      <DeleteButton id={a.id} action={deleteArticle} label="Smazat" confirmText="Opravdu smazat tento článek?" />
                    </td>
                  </tr>
                ))}
                {(articles ?? []).length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                      Tato kategorie zatím neobsahuje žádné články.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="card p-5">
            <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Upravit kategorii</h2>
            <CategoryForm category={category} action={boundUpdate} />
          </div>
          <div className="card p-5">
            <h2 className="mb-2 font-semibold text-red-600">Nebezpečná zóna</h2>
            <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
              Smazáním kategorie se smažou i všechny její články.
            </p>
            <DeleteButton
              id={category.id}
              action={async () => boundDelete()}
              label="Smazat kategorii"
              confirmText="Opravdu smazat tuto kategorii a všechny její články?"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
