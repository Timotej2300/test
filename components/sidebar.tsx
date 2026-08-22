'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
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
  const activeCategorySlug = pathname.split('/')[2] ?? null
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(categories.map((c) => [c.slug, c.slug === activeCategorySlug]))
  )

  if (categories.length === 0) {
    return (
      <div className="p-4 text-sm text-slate-500 dark:text-slate-400">
        Wiki zatím neobsahuje žádné kategorie.
      </div>
    )
  }

  return (
    <nav className="flex flex-col gap-1 p-3">
      {categories.map((category) => {
        const isOpen = expanded[category.slug] ?? false
        const isActiveCategory = activeCategorySlug === category.slug

        return (
          <div key={category.id}>
            <button
              onClick={() => setExpanded((e) => ({ ...e, [category.slug]: !isOpen }))}
              className={cn(
                'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                isActiveCategory
                  ? 'bg-aqua-50 text-aqua-700 dark:bg-aqua-900/30 dark:text-aqua-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
              )}
            >
              <span className="flex items-center gap-2">
                <span aria-hidden>{category.icon || '📁'}</span>
                {category.name}
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className={cn('shrink-0 transition-transform duration-200', isOpen && 'rotate-90')}
              >
                <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              className={cn(
                'ml-3 overflow-hidden border-l border-slate-200 pl-3 transition-all duration-200 dark:border-white/10',
                isOpen ? 'mt-1 max-h-[999px] opacity-100' : 'max-h-0 opacity-0'
              )}
            >
              {category.articles.map((article) => {
                const href = `/wiki/${category.slug}/${article.slug}`
                const isActive = pathname === href
                return (
                  <Link
                    key={article.id}
                    href={href}
                    onClick={onNavigate}
                    className={cn(
                      'block rounded-md px-3 py-1.5 text-sm transition-colors',
                      isActive
                        ? 'font-medium text-aqua-700 dark:text-aqua-300'
                        : 'text-slate-500 hover:text-aqua-600 dark:text-slate-400 dark:hover:text-aqua-400'
                    )}
                  >
                    {article.title}
                  </Link>
                )
              })}
              {category.articles.length === 0 && (
                <p className="px-3 py-1.5 text-xs text-slate-400">Zatím bez článků</p>
              )}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
