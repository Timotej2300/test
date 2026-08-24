import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getArticlesByTag } from '@/lib/data'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ArticleCard } from '@/components/article-card'

interface Props {
  params: { tag: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await getArticlesByTag(params.tag)
  if (!tag) return {}
  return { title: `#${tag.name}` }
}

export default async function TagPage({ params }: Props) {
  const { tag, articles } = await getArticlesByTag(params.tag)
  if (!tag) notFound()

  return (
    <div>
      <Breadcrumbs items={[{ label: `#${tag.name}` }]} />
      <h1 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">#{tag.name}</h1>

      {articles.length === 0 ? (
        <div className="card p-10 text-center text-slate-500 dark:text-slate-400">
          S tímto tagem zatím nejsou žádné publikované články.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}
