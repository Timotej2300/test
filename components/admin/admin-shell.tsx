'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'
import { logout } from '@/lib/actions/auth'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊' },
  { href: '/admin/categories', label: 'Kategorie', icon: '📁' },
  { href: '/admin/articles', label: 'Články', icon: '📄' },
  { href: '/admin/admins', label: 'Administrátoři', icon: '👤' },
  { href: '/admin/settings', label: 'Nastavení', icon: '⚙️' },
  { href: '/admin/audit-log', label: 'Audit log', icon: '🧾' }
]

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)

  function isActive(href: string) {
    return href === '/admin' ? pathname === '/admin' : pathname.startsWith(href)
  }

  const nav = (
    <nav className="flex flex-col gap-1 p-3">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setDrawerOpen(false)}
          className={cn(
            'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
            isActive(item.href)
              ? 'bg-aqua-50 text-aqua-700 dark:bg-aqua-900/30 dark:text-aqua-300'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
          )}
        >
          <span aria-hidden>{item.icon}</span>
          {item.label}
        </Link>
      ))}
    </nav>
  )

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-surface-dark/80 lg:px-8">
        <button onClick={() => setDrawerOpen(true)} className="btn-secondary !px-2.5 !py-2 lg:hidden" aria-label="Otevřít menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <Link href="/admin" className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-aqua-400 to-aqua-600 text-white">⛏</span>
          Administrace
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-sm text-slate-500 dark:text-slate-400 sm:inline">{email}</span>
          <ThemeToggle />
          <form action={logout}>
            <button type="submit" className="btn-secondary">
              Odhlásit se
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 lg:px-8">
        <aside className="sticky top-24 hidden h-[calc(100vh-7rem)] w-56 shrink-0 lg:block">
          <div className="card">{nav}</div>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-white shadow-2xl dark:bg-surface-darkcard">
            <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-white/10">
              <span className="font-semibold text-slate-900 dark:text-white">Menu</span>
              <button onClick={() => setDrawerOpen(false)} className="btn-secondary !px-2.5 !py-2">✕</button>
            </div>
            {nav}
          </div>
        </div>
      )}
    </div>
  )
}
