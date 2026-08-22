import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { getCategoryBySlug } from '@/lib/data'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ArticleCard } from '@/components/article-card'

interface Props {
  params: { category: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategoryBySlug(params.category)
  if (!category) return {}
  return {
    title: category.name,
    description: category.description || undefined
  }
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategoryBySlug(params.category)
  if (!category) notFound()

  const supabase = createClient()
  const { data: articles } = await supabase
    .from('articles')
    .select('*, categories(id, name, slug)')
    .eq('category_id', category.id)
    .eq('published', true)
    .order('sort_order', { ascending: true })

  return (
    <div>
      <Breadcrumbs items={[{ label: category.name }]} />

      <div className="mb-8 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-aqua-50 text-2xl dark:bg-aqua-900/30">
          {category.icon || '📁'}
        </span>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{category.name}</h1>
          {category.description && <p className="text-slate-500 dark:text-slate-400">{category.description}</p>}
        </div>
      </div>

      {!articles || articles.length === 0 ? (
        <div className="card p-10 text-center text-slate-500 dark:text-slate-400">
          Tato kategorie zatím neobsahuje žádné publikované články.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a: any) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}
