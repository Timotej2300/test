import { searchWiki } from '@/lib/data'
import { Breadcrumbs } from '@/components/breadcrumbs'
import Link from 'next/link'

interface Props {
  searchParams: { q?: string }
}

export default async function SearchPage({ searchParams }: Props) {
  const q = searchParams.q || ''
  const results = q ? await searchWiki(q) : []

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Výsledky hledání' }]} />
      <h1 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
        Výsledky pro „{q}“
      </h1>

      {results.length === 0 ? (
        <div className="card p-10 text-center text-slate-500 dark:text-slate-400">
          Nic nenalezeno. Zkus jiné hledané slovo.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {results.map((r: any) => {
            const cat = Array.isArray(r.categories) ? r.categories[0] : r.categories
            return (
              <Link key={r.id} href={cat ? `/wiki/${cat.slug}/${r.slug}` : '#'} className="card card-hover p-4">
                <p className="text-xs font-medium text-aqua-600 dark:text-aqua-400">{cat?.name}</p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">{r.title}</p>
                {r.description && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{r.description}</p>}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
