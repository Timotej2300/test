'use server'

import { createClient } from '@/lib/supabase/server'

export async function rateArticle(articleId: string, helpful: boolean) {
  const supabase = createClient()
  const { error } = await supabase.rpc('increment_article_rating', {
    p_article_id: articleId,
    p_helpful: helpful
  })
  if (error) throw new Error(error.message)
}
