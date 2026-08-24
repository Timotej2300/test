import { ArticleCard } from '@/components/article-card'
import type { ArticleWithCategory } from '@/types/database'

export function RelatedArticles({ articles }: { articles: ArticleWithCategory[] }) {
  if (articles.length === 0) return null
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Související články</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  )
}
