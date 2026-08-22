import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getArticle, getAdjacentArticles } from '@/lib/data'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ArticleContent } from '@/components/article-content'
import { TableOfContents } from '@/components/table-of-contents'
import { formatDate } from '@/lib/utils'

interface Props {
  params: { category: string; article: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await getArticle(params.category, params.article)
  if (!result) return {}
  return {
    title: result.article.title,
    description: result.article.description || undefined,
    openGraph: {
      title: result.article.title,
      description: result.article.description || undefined,
      images: result.article.image ? [result.article.image] : undefined
    }
  }
}

export default async function ArticlePage({ params }: Props) {
  const result = await getArticle(params.category, params.article)
  if (!result) notFound()

  const { article, category } = result
  const { prev, next } = await getAdjacentArticles(category.id, article.sort_order)

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_260px]">
      <div>
        <Breadcrumbs items={[{ label: category.name, href: `/wiki/${category.slug}` }, { label: article.title }]} />

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{article.title}</h1>
          {article.description && (
            <p className="mt-2 text-slate-500 dark:text-slate-400">{article.description}</p>
          )}
          <p className="mt-3 text-xs text-slate-400">Naposledy aktualizováno {formatDate(article.updated_at)}</p>
        </div>

        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className="mb-6 w-full rounded-xl2 border border-slate-200 dark:border-white/10"
          />
        )}

        <ArticleContent content={article.content} />

        <div className="mt-10 grid gap-3 border-t border-slate-200 pt-6 dark:border-white/10 sm:grid-cols-2">
          {prev ? (
            <Link href={`/wiki/${category.slug}/${prev.slug}`} className="card card-hover p-4">
              <p className="text-xs text-slate-400">← Předchozí</p>
              <p className="mt-1 font-medium text-slate-800 dark:text-slate-100">{prev.title}</p>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link href={`/wiki/${category.slug}/${next.slug}`} className="card card-hover p-4 sm:text-right">
              <p className="text-xs text-slate-400">Další →</p>
              <p className="mt-1 font-medium text-slate-800 dark:text-slate-100">{next.title}</p>
            </Link>
          )}
        </div>
      </div>

      <aside className="hidden xl:block">
        <div className="sticky top-24">
          <TableOfContents content={article.content} />
        </div>
      </aside>
    </div>
  )
}
