import Link from 'next/link'
import type { Category } from '@/types/database'

export function CategoryCard({ category, articleCount }: { category: Category; articleCount: number }) {
  return (
    <Link href={`/wiki/${category.slug}`} className="card card-hover flex flex-col gap-3 p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-aqua-50 text-xl dark:bg-gradient-to-br dark:from-aqua-500/25 dark:to-aqua-600/10 dark:ring-1 dark:ring-inset dark:ring-aqua-500/25">
          {category.icon || '📁'}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-900 dark:text-white">{category.name}</h3>
          <p className="text-xs text-slate-400">{articleCount} {articleCount === 1 ? 'článek' : articleCount < 5 ? 'články' : 'článků'}</p>
        </div>
      </div>
      {category.description && (
        <p className="line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{category.description}</p>
      )}
    </Link>
  )
}
