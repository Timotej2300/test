'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { CategoryWithArticles, SiteSettings } from '@/types/database'
import { Sidebar } from '@/components/sidebar'
import { SearchBar } from '@/components/search-bar'
import { ThemeToggle } from '@/components/theme-toggle'

export function SiteShell({
  categories,
  settings,
  children
}: {
  categories: CategoryWithArticles[]
  settings: SiteSettings
  children: React.ReactNode
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-surface-dark/80">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:px-8">
          <button
            onClick={() => setDrawerOpen(true)}
            className="btn-secondary !px-2.5 !py-2 lg:hidden"
            aria-label="Otevřít navigaci"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-aqua-400 to-aqua-600 text-white shadow-sm">
              ⛏
            </span>
            <span className="hidden sm:inline">{settings.site_name}</span>
          </Link>

          <div className="mx-auto hidden max-w-md flex-1 md:block">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {settings.discord_url && (
              <a
                href={settings.discord_url}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary hidden sm:inline-flex"
              >
                Discord
              </a>
            )}
            <ThemeToggle />
          </div>
        </div>
        <div className="border-t border-slate-200/70 px-4 py-2 dark:border-white/10 md:hidden">
          <SearchBar />
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 lg:px-8">
        <aside className="sticky top-24 hidden h-[calc(100vh-7rem)] w-64 shrink-0 overflow-y-auto scrollbar-thin lg:block">
          <div className="card">
            <Sidebar categories={categories} />
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40 animate-fadeUp" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl dark:bg-surface-darkcard">
            <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-white/10">
              <span className="font-semibold text-slate-900 dark:text-white">Navigace</span>
              <button onClick={() => setDrawerOpen(false)} className="btn-secondary !px-2.5 !py-2" aria-label="Zavřít">
                ✕
              </button>
            </div>
            <Sidebar categories={categories} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
