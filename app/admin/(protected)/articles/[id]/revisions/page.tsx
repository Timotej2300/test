import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { RestoreRevisionButton } from '@/components/admin/restore-revision-button'
import { formatDate } from '@/lib/utils'

export default async function ArticleRevisionsPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: article } = await supabase.from('articles').select('id, title').eq('id', params.id).single()
  if (!article) notFound()

  const { data: revisions } = await supabase
    .from('article_revisions')
    .select('*, profiles(email)')
    .eq('article_id', params.id)
    .order('created_at', { ascending: false })

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: 'Články', href: '/admin/articles' },
          { label: article.title, href: `/admin/articles/${article.id}` },
          { label: 'Historie verzí' }
        ]}
      />

      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Historie verzí</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Uloženo se pouze verze před poslední úpravou. Obnovením se aktuální stav také uloží jako nová verze.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {(revisions ?? []).map((r: any) => (
          <div key={r.id} className="card flex items-start justify-between gap-4 p-4">
            <div>
              <p className="font-medium text-slate-800 dark:text-slate-100">{r.title}</p>
              <p className="mt-1 text-xs text-slate-400">
                {r.profiles?.email ?? 'Neznámý administrátor'} · {formatDate(r.created_at)}
              </p>
              {r.description && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{r.description}</p>}
            </div>
            <RestoreRevisionButton articleId={article.id} revisionId={r.id} />
          </div>
        ))}
        {(revisions ?? []).length === 0 && (
          <div className="card p-10 text-center text-slate-400">Tento článek ještě nemá žádnou uloženou historii.</div>
        )}
      </div>
    </div>
  )
}
