'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Result {
  id: string
  title: string
  description: string | null
  slug: string
  categories: { name: string; slug: string } | { name: string; slug: string }[] | null
}

export function SearchBar({ large = false, placeholder = 'Vyhledat ve Wiki...' }: { large?: boolean; placeholder?: string }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Result[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    setLoading(true)
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        const data = await res.json()
        setResults(data.results ?? [])
        setOpen(true)
      } finally {
        setLoading(false)
      }
    }, 250)
    return () => clearTimeout(timeout)
  }, [query])

  function categoryOf(r: Result) {
    return Array.isArray(r.categories) ? r.categories[0] : r.categories
  }

  function submit() {
    if (query.trim()) router.push(`/wiki/hledat?q=${encodeURIComponent(query)}`)
  }

  return (
    <div ref={ref} className="relative w-full">
      <div className={`flex items-center gap-2 rounded-xl border border-slate-300 bg-white pl-4 pr-2 transition-colors focus-within:border-aqua-500 dark:border-white/10 dark:bg-white/5 dark:focus-within:border-aqua-500/60 ${large ? 'py-3.5 shadow-sm' : 'py-2'}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-slate-400">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="m21 21-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setOpen(true)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder={placeholder}
          className={`w-full bg-transparent outline-none placeholder:text-slate-400 dark:text-slate-100 ${large ? 'text-base' : 'text-sm'}`}
        />
        {loading && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-aqua-300 border-t-aqua-600" />
        )}
      </div>

      {open && query.trim() && (
        <div className="card absolute z-50 mt-2 w-full max-h-96 overflow-y-auto scrollbar-thin animate-fadeUp p-2">
          {results.length === 0 && !loading && (
            <p className="px-3 py-4 text-center text-sm text-slate-500">Nic nenalezeno pro „{query}“.</p>
          )}
          {results.map((r) => {
            const cat = categoryOf(r)
            return (
              <Link
                key={r.id}
                href={cat ? `/wiki/${cat.slug}/${r.slug}` : '#'}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-aqua-50 dark:hover:bg-white/5"
              >
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{r.title}</p>
                {r.description && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">{r.description}</p>
                )}
                {cat && <p className="mt-1 text-xs text-aqua-600 dark:text-aqua-400">{cat.name}</p>}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
