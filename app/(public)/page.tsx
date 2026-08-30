import Link from 'next/link'
import { getSettings, getSidebarStructure, getPopularArticles, getRecentArticles } from '@/lib/data'
import { SearchBar } from '@/components/search-bar'
import { CategoryCard } from '@/components/category-card'
import { ArticleCard } from '@/components/article-card'
import { ServerIpBadge } from '@/components/server-ip-badge'

export default async function HomePage() {
  const [settings, categories, popular, recent] = await Promise.all([
    getSettings(),
    getSidebarStructure(),
    getPopularArticles(6),
    getRecentArticles(6)
  ])

  const totalArticles = categories.reduce((acc, c) => acc + c.articles.length, 0)

  return (
    <div className="flex flex-col gap-16">
      <section className="crafting-grid nc-glow relative overflow-hidden rounded-2xl border border-aqua-100 bg-gradient-to-b from-aqua-50/60 to-transparent px-6 py-16 text-center dark:border-white/[0.06] dark:from-transparent sm:px-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-aqua-600 dark:text-aqua-400">
          Znalostní báze serveru
        </p>
        <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {settings.site_name}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-300">
          {settings.description || 'Vše, co potřebuješ vědět o hraní na našem serveru, na jednom místě.'}
        </p>

        <div className="mx-auto mt-8 max-w-xl">
          <SearchBar large />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {settings.server_ip && <ServerIpBadge ip={settings.server_ip} />}
          {settings.discord_url && (
            <a href={settings.discord_url} target="_blank" rel="noreferrer" className="btn-primary">
              Připojit se na Discord
            </a>
          )}
        </div>
      </section>

      {categories.length === 0 ? (
        <section className="card p-10 text-center">
          <p className="text-lg font-medium text-slate-700 dark:text-slate-200">Wiki se právě připravuje</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Administrátor zatím nevytvořil žádné kategorie. Obsah se zde objeví automaticky.
          </p>
        </section>
      ) : (
        <>
          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Kategorie</h2>
              <span className="text-sm text-slate-400">{totalArticles} článků celkem</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => (
                <CategoryCard key={c.id} category={c} articleCount={c.articles.length} />
              ))}
            </div>
          </section>

          {popular.length > 0 && (
            <section>
              <h2 className="mb-5 text-xl font-semibold text-slate-900 dark:text-white">Nejčastější články</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {popular.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </section>
          )}

          {recent.length > 0 && (
            <section>
              <h2 className="mb-5 text-xl font-semibold text-slate-900 dark:text-white">Nejnovější aktualizace</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recent.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <section className="card flex flex-col items-center gap-3 p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Nenašel jsi, co jsi hledal?</h2>
        <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
          Zkus vyhledávání nahoře, nebo se zeptej na našem Discordu — rádi pomůžeme.
        </p>
        {settings.discord_url && (
          <Link href={settings.discord_url} target="_blank" className="btn-secondary">
            Zeptat se na Discordu
          </Link>
        )}
      </section>
    </div>
  )
}
