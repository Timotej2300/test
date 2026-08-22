import type { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'
import { getSettings } from '@/lib/data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSettings()
  const base = settings.website_url || 'https://nationcraft.cz'
  const supabase = createClient()

  const { data: categories } = await supabase.from('categories').select('slug').eq('visible', true)
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, updated_at, categories(slug)')
    .eq('published', true)

  const categoryUrls = (categories ?? []).map((c) => ({
    url: `${base}/wiki/${c.slug}`,
    changeFrequency: 'weekly' as const
  }))

  const articleUrls = (articles ?? []).map((a: any) => ({
    url: `${base}/wiki/${a.categories?.slug}/${a.slug}`,
    lastModified: a.updated_at,
    changeFrequency: 'weekly' as const
  }))

  return [{ url: base, changeFrequency: 'daily' }, ...categoryUrls, ...articleUrls]
}
