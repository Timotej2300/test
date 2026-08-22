import type { MetadataRoute } from 'next'
import { getSettings } from '@/lib/data'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSettings()
  const base = settings.website_url || 'https://nationcraft.cz'
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/admin' }],
    sitemap: `${base}/sitemap.xml`
  }
}
