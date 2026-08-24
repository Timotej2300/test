import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ArticleForm } from '@/components/admin/article-form'
import { DeleteButton } from '@/components/admin/delete-button'
import { updateArticle, deleteArticle } from '@/lib/actions/articles'

export default async function EditArticlePage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: article } = await supabase.from('articles').select('*').eq('id', params.id).single()
  if (!article) notFound()

  const { data: categories } = await supabase.from('categories').select('*').order('sort_order')

  const { data: tagRows } = await supabase
    .from('article_tags')
    .select('tags(name)')
    .eq('article_id', params.id)

  const defaultTags = (tagRows ?? [])
    .map((r: any) => r.tags?.name)
    .filter(Boolean)
    .join(', ')

  const boundUpdate = updateArticle.bind(null, article.id)

  return (
    <div className="max-w-3xl">
      <Breadcrumbs items={[{ label: 'Články', href: '/admin/articles' }, { label: article.title }]} />

      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{article.title}</h1>
        <div className="flex items-center gap-4">
          <Link href={`/admin/articles/${article.id}/revisions`} className="text-sm text-aqua-600 hover:underline dark:text-aqua-400">
            Historie verzí
          </Link>
          <DeleteButton id={article.id} action={deleteArticle} label="Smazat článek" confirmText="Opravdu smazat tento článek?" />
        </div>
      </div>

      <div className="card p-6">
        <ArticleForm article={article} categories={categories ?? []} defaultTags={defaultTags} action={boundUpdate} />
      </div>
    </div>
  )
}
