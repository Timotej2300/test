import { createClient } from '@/lib/supabase/server'
import type { Article, ArticleWithCategory, Category, CategoryWithArticles, SiteSettings, Tag } from '@/types/database'

export async function getSettings(): Promise<SiteSettings> {
  const supabase = createClient()
  const { data } = await supabase.from('site_settings').select('*').eq('id', 1).single()
  return (
    data ?? {
      id: 1,
      site_name: 'NationCraft Wiki',
      description: '',
      server_ip: '',
      discord_url: '',
      website_url: '',
      logo_url: null,
      favicon_url: null,
      seo_title: null,
      seo_description: null,
      maintenance_mode: false,
      default_theme: 'system'
    }
  )
}

export async function getSidebarStructure(): Promise<CategoryWithArticles[]> {
  const supabase = createClient()
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('visible', true)
    .order('sort_order', { ascending: true })

  if (!categories) return []

  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true })

  return categories.map((category: Category) => ({
    ...category,
    articles: (articles ?? []).filter((a: Article) => a.category_id === category.id)
  }))
}

export async function getPopularArticles(limit = 6): Promise<ArticleWithCategory[]> {
  const supabase = createClient()
  const { data } = await supabase
    .from('articles')
    .select('*, categories(id, name, slug)')
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .limit(limit)
  return (data as ArticleWithCategory[]) ?? []
}

export async function getRecentArticles(limit = 6): Promise<ArticleWithCategory[]> {
  const supabase = createClient()
  const { data } = await supabase
    .from('articles')
    .select('*, categories(id, name, slug)')
    .eq('published', true)
    .order('updated_at', { ascending: false })
    .limit(limit)
  return (data as ArticleWithCategory[]) ?? []
}

export async function getCategoryBySlug(slug: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .eq('visible', true)
    .single()
  return data as Category | null
}

export async function getArticle(categorySlug: string, articleSlug: string) {
  const supabase = createClient()
  const category = await getCategoryBySlug(categorySlug)
  if (!category) return null

  const { data } = await supabase
    .from('articles')
    .select('*')
    .eq('category_id', category.id)
    .eq('slug', articleSlug)
    .eq('published', true)
    .single()

  if (!data) return null

  const { data: tagRows } = await supabase
    .from('article_tags')
    .select('tags(id, name, slug)')
    .eq('article_id', data.id)

  const tags = (tagRows ?? []).map((r: any) => r.tags).filter(Boolean)

  return { article: data as Article, category, tags: tags as Tag[] }
}

export async function getRelatedArticles(articleId: string, categoryId: string, tagIds: string[], limit = 4) {
  const supabase = createClient()

  const { data: sameCategory } = await supabase
    .from('articles')
    .select('*, categories(id, name, slug)')
    .eq('category_id', categoryId)
    .eq('published', true)
    .neq('id', articleId)
    .order('sort_order', { ascending: true })
    .limit(limit)

  const results: ArticleWithCategory[] = [...(sameCategory ?? [])]

  if (results.length < limit && tagIds.length > 0) {
    const { data: tagMatches } = await supabase
      .from('article_tags')
      .select('articles(*, categories(id, name, slug))')
      .in('tag_id', tagIds)

    for (const row of tagMatches ?? []) {
      const article = (row as any).articles
      if (!article || article.id === articleId) continue
      if (!article.published) continue
      if (results.some((r) => r.id === article.id)) continue
      results.push(article)
      if (results.length >= limit) break
    }
  }

  return results.slice(0, limit)
}

export async function getTagBySlug(slug: string) {
  const supabase = createClient()
  const { data } = await supabase.from('tags').select('*').eq('slug', slug).single()
  return data as Tag | null
}

export async function getArticlesByTag(tagSlug: string) {
  const supabase = createClient()
  const tag = await getTagBySlug(tagSlug)
  if (!tag) return { tag: null, articles: [] as ArticleWithCategory[] }

  const { data } = await supabase
    .from('article_tags')
    .select('articles(*, categories(id, name, slug))')
    .eq('tag_id', tag.id)

  const articles = (data ?? [])
    .map((r: any) => r.articles)
    .filter((a: any) => a && a.published)

  return { tag, articles: articles as ArticleWithCategory[] }
}

export async function getAdjacentArticles(categoryId: string, sortOrder: number) {
  const supabase = createClient()
  const { data: prev } = await supabase
    .from('articles')
    .select('title, slug')
    .eq('category_id', categoryId)
    .eq('published', true)
    .lt('sort_order', sortOrder)
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle()

  const { data: next } = await supabase
    .from('articles')
    .select('title, slug')
    .eq('category_id', categoryId)
    .eq('published', true)
    .gt('sort_order', sortOrder)
    .order('sort_order', { ascending: true })
    .limit(1)
    .maybeSingle()

  return { prev, next }
}

export async function searchWiki(query: string) {
  const supabase = createClient()
  if (!query.trim()) return []

  const { data } = await supabase
    .from('articles')
    .select('id, title, slug, description, content, categories(name, slug)')
    .eq('published', true)
    .or(`title.ilike.%${query}%,description.ilike.%${query}%,content.ilike.%${query}%`)
    .limit(10)

  return data ?? []
}
