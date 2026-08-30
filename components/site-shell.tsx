'use client'

import Image from 'next/image'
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
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-white/[0.06] dark:bg-[#070a12]/90">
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

          <Link href="/" className="flex shrink-0 items-center gap-2.5 font-semibold text-slate-900 dark:text-white">
            <span className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#0a0f1c] ring-1 ring-white/10">
              <Image
                src={settings.logo_url || '/logo.png'}
                alt={settings.site_name}
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="hidden sm:inline tracking-tight">{settings.site_name}</span>
          </Link>

          <nav className="ml-2 hidden items-center gap-1 lg:flex">
            <Link href="/" className="nc-topnav-link">
              Domů
            </Link>
            <Link href="/wiki/hledat" className="nc-topnav-link">
              Hledat
            </Link>
            {settings.website_url && (
              <a href={settings.website_url} target="_blank" rel="noreferrer" className="nc-topnav-link">
                Web serveru
              </a>
            )}
          </nav>

          <div className="mx-auto hidden max-w-md flex-1 md:block">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {settings.server_ip && (
              <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 dark:flex">
                <span className="nc-pulse-dot" />
                Online
              </span>
            )}
            {settings.discord_url && (
              <a
                href={settings.discord_url}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary hidden sm:inline-flex"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127c-.598.35-1.22.647-1.873.893a.076.076 0 0 0-.04.106c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.673-3.549-13.66a.06.06 0 0 0-.031-.028ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.955 2.418-2.157 2.418Zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
                </svg>
                Discord
              </a>
            )}
            <Link href="/admin/login" className="btn-primary hidden sm:inline-flex">
              Přihlásit se
            </Link>
            <ThemeToggle />
          </div>
        </div>
        <div className="border-t border-slate-200/70 px-4 py-2 dark:border-white/[0.06] md:hidden">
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
          <div className="absolute inset-0 bg-black/60 animate-fadeUp" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl dark:bg-[#0d1220]">
            <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-white/[0.06]">
              <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <Image src={settings.logo_url || '/logo.png'} alt="" width={24} height={24} className="rounded" />
                {settings.site_name}
              </span>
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
