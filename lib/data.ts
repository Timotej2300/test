import { createClient } from '@/lib/supabase/server'
import type { Article, ArticleWithCategory, Category, CategoryWithArticles, SiteSettings } from '@/types/database'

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
  return { article: data as Article, category }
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
