import Link from 'next/link'
import type { ArticleWithCategory } from '@/types/database'
import { formatDate } from '@/lib/utils'

export function ArticleCard({ article }: { article: ArticleWithCategory }) {
  const category = Array.isArray(article.categories) ? article.categories[0] : article.categories
  return (
    <Link
      href={category ? `/wiki/${category.slug}/${article.slug}` : '#'}
      className="card card-hover flex flex-col gap-2 p-5"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-aqua-600 dark:text-aqua-400">
        <span aria-hidden>{article.icon || '📄'}</span>
        {category?.name}
      </div>
      <h3 className="font-semibold text-slate-900 dark:text-white">{article.title}</h3>
      {article.description && (
        <p className="line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{article.description}</p>
      )}
      <p className="mt-1 text-xs text-slate-400">Aktualizováno {formatDate(article.updated_at)}</p>
    </Link>
  )
}
