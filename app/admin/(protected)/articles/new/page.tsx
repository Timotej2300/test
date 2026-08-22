import { createClient } from '@/lib/supabase/server'
import { ArticleForm } from '@/components/admin/article-form'
import { createArticle } from '@/lib/actions/articles'

export default async function NewArticlePage({ searchParams }: { searchParams: { category?: string } }) {
  const supabase = createClient()
  const { data: categories } = await supabase.from('categories').select('*').order('sort_order')

  return (
    <div className="max-w-3xl">
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">Vytvořit článek</h1>
      <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">Nový článek se zobrazí na Wiki až po publikování.</p>
      <div className="card p-6">
        <ArticleForm categories={categories ?? []} defaultCategoryId={searchParams.category} action={createArticle} />
      </div>
    </div>
  )
}
