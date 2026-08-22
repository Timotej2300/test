'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth'

export async function updateSettings(formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const { error } = await supabase
    .from('site_settings')
    .update({
      site_name: String(formData.get('site_name') || ''),
      description: String(formData.get('description') || '') || null,
      server_ip: String(formData.get('server_ip') || '') || null,
      discord_url: String(formData.get('discord_url') || '') || null,
      website_url: String(formData.get('website_url') || '') || null,
      logo_url: String(formData.get('logo_url') || '') || null,
      favicon_url: String(formData.get('favicon_url') || '') || null,
      seo_title: String(formData.get('seo_title') || '') || null,
      seo_description: String(formData.get('seo_description') || '') || null,
      maintenance_mode: formData.get('maintenance_mode') === 'on',
      default_theme: String(formData.get('default_theme') || 'system')
    })
    .eq('id', 1)

  if (error) throw new Error(error.message)

  revalidatePath('/', 'layout')
  revalidatePath('/admin/settings')
}
