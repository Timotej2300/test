import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'

async function getStats() {
  const supabase = createClient()
  const [{ count: categoriesCount }, { count: articlesCount }, { count: publishedCount }, { count: unpublishedCount }] =
    await Promise.all([
      supabase.from('categories').select('*', { count: 'exact', head: true }),
      supabase.from('articles').select('*', { count: 'exact', head: true }),
      supabase.from('articles').select('*', { count: 'exact', head: true }).eq('published', true),
      supabase.from('articles').select('*', { count: 'exact', head: true }).eq('published', false)
    ])

  const { data: recentArticles } = await supabase
    .from('articles')
    .select('id, title, slug, updated_at, published')
    .order('updated_at', { ascending: false })
    .limit(5)

  const { data: recentActions } = await supabase
    .from('audit_logs')
    .select('id, action, entity_type, created_at, profiles(email)')
    .order('created_at', { ascending: false })
    .limit(8)

  return {
    categoriesCount: categoriesCount ?? 0,
    articlesCount: articlesCount ?? 0,
    publishedCount: publishedCount ?? 0,
    unpublishedCount: unpublishedCount ?? 0,
    recentArticles: recentArticles ?? [],
    recentActions: recentActions ?? []
  }
}

const actionLabels: Record<string, string> = {
  create: 'vytvořil(a)',
  update: 'upravil(a)',
  delete: 'smazal(a)',
  publish: 'publikoval(a)',
  unpublish: 'skryl(a)',
  show: 'zobrazil(a)',
  hide: 'skryl(a)',
  reset_password: 'obnovil(a) heslo pro',
  change_email: 'změnil(a) email pro'
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    { label: 'Celkem kategorií', value: stats.categoriesCount },
    { label: 'Celkem článků', value: stats.articlesCount },
    { label: 'Publikované články', value: stats.publishedCount },
    { label: 'Nepublikované články', value: stats.unpublishedCount }
  ]

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Přehled obsahu a aktivity Wiki.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{c.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Nedávno aktualizované články</h2>
          <div className="flex flex-col divide-y divide-slate-100 dark:divide-white/5">
            {stats.recentArticles.map((a) => (
              <Link key={a.id} href={`/admin/articles/${a.id}`} className="flex items-center justify-between py-2.5 text-sm">
                <span className="truncate text-slate-700 dark:text-slate-200">{a.title}</span>
                <span className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-xs ${a.published ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40' : 'bg-slate-100 text-slate-500 dark:bg-white/5'}`}>
                  {a.published ? 'Publikováno' : 'Skryto'}
                </span>
              </Link>
            ))}
            {stats.recentArticles.length === 0 && <p className="py-4 text-sm text-slate-400">Zatím žádné články.</p>}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Poslední akce administrátorů</h2>
          <div className="flex flex-col divide-y divide-slate-100 dark:divide-white/5">
            {stats.recentActions.map((a: any) => (
              <div key={a.id} className="py-2.5 text-sm text-slate-600 dark:text-slate-300">
                <span className="font-medium text-slate-800 dark:text-slate-100">{a.profiles?.email ?? 'Neznámý'}</span>{' '}
                {actionLabels[a.action] ?? a.action} {a.entity_type === 'article' ? 'článek' : a.entity_type === 'category' ? 'kategorii' : 'administrátora'}
                <span className="ml-2 text-xs text-slate-400">{formatDate(a.created_at)}</span>
              </div>
            ))}
            {stats.recentActions.length === 0 && <p className="py-4 text-sm text-slate-400">Zatím žádná aktivita.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
