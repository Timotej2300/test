'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth'
import { slugify } from '@/lib/utils'

async function logAction(action: string, entityId: string | null) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  await supabase.from('audit_logs').insert({
    admin_id: user?.id ?? null,
    action,
    entity_type: 'article',
    entity_id: entityId
  })
}

export async function createArticle(formData: FormData) {
  const { user } = await requireAdmin()
  const supabase = createClient()

  const title = String(formData.get('title') || '').trim()
  if (!title) throw new Error('Název je povinný')

  const slug = slugify(String(formData.get('slug') || title))

  const { data, error } = await supabase
    .from('articles')
    .insert({
      category_id: String(formData.get('category_id')),
      title,
      slug,
      description: String(formData.get('description') || '') || null,
      content: String(formData.get('content') || ''),
      icon: String(formData.get('icon') || '') || null,
      image: String(formData.get('image') || '') || null,
      sort_order: Number(formData.get('sort_order') || 0),
      published: formData.get('published') === 'on',
      author_id: user.id
    })
    .select()
    .single()

  if (error) throw new Error(error.message)

  await logAction('create', data.id)
  revalidatePath('/admin/articles')
  revalidatePath('/')
  redirect(`/admin/articles/${data.id}`)
}

export async function updateArticle(id: string, formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const title = String(formData.get('title') || '').trim()
  const slug = slugify(String(formData.get('slug') || title))

  const { error } = await supabase
    .from('articles')
    .update({
      category_id: String(formData.get('category_id')),
      title,
      slug,
      description: String(formData.get('description') || '') || null,
      content: String(formData.get('content') || ''),
      icon: String(formData.get('icon') || '') || null,
      image: String(formData.get('image') || '') || null,
      sort_order: Number(formData.get('sort_order') || 0),
      published: formData.get('published') === 'on'
    })
    .eq('id', id)

  if (error) throw new Error(error.message)

  await logAction('update', id)
  revalidatePath('/admin/articles')
  revalidatePath(`/admin/articles/${id}`)
  revalidatePath('/')
}

export async function deleteArticle(id: string) {
  await requireAdmin()
  const supabase = createClient()
  const { error } = await supabase.from('articles').delete().eq('id', id)
  if (error) throw new Error(error.message)
  await logAction('delete', id)
  revalidatePath('/admin/articles')
  revalidatePath('/')
  redirect('/admin/articles')
}

export async function togglePublish(id: string, published: boolean) {
  await requireAdmin()
  const supabase = createClient()
  const { error } = await supabase.from('articles').update({ published }).eq('id', id)
  if (error) throw new Error(error.message)
  await logAction(published ? 'publish' : 'unpublish', id)
  revalidatePath('/admin/articles')
  revalidatePath('/')
}
