'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { CategoryWithArticles } from '@/types/database'
import { cn } from '@/lib/utils'

export function Sidebar({
  categories,
  onNavigate
}: {
  categories: CategoryWithArticles[]
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  if (categories.length === 0) {
    return (
      <div className="p-4 text-sm text-slate-500 dark:text-slate-400">
        Wiki zatím neobsahuje žádné kategorie.
      </div>
    )
  }

  return (
    <nav className="flex flex-col gap-0.5 p-3 pb-4">
      {categories.map((category) => (
        <div key={category.id}>
          <p className="nc-nav-group">{category.name}</p>

          {category.articles.map((article) => {
            const href = `/wiki/${category.slug}/${article.slug}`
            const isActive = pathname === href
            return (
              <Link
                key={article.id}
                href={href}
                onClick={onNavigate}
                className={cn('nc-nav-item', isActive && 'active')}
              >
                <span className="shrink-0 text-base leading-none" aria-hidden>
                  {article.icon || '📄'}
                </span>
                <span className="truncate">{article.title}</span>
              </Link>
            )
          })}

          {category.articles.length === 0 && (
            <p className="px-3 py-1.5 text-xs text-slate-400">Zatím bez článků</p>
          )}
        </div>
      ))}
    </nav>
  )
}
