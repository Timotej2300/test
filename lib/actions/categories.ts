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
    entity_type: 'category',
    entity_id: entityId
  })
}

export async function createCategory(formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const name = String(formData.get('name') || '').trim()
  if (!name) throw new Error('Název je povinný')

  const slug = slugify(String(formData.get('slug') || name))

  const { data, error } = await supabase
    .from('categories')
    .insert({
      name,
      slug,
      description: String(formData.get('description') || '') || null,
      icon: String(formData.get('icon') || '') || null,
      image: String(formData.get('image') || '') || null,
      sort_order: Number(formData.get('sort_order') || 0),
      visible: formData.get('visible') === 'on'
    })
    .select()
    .single()

  if (error) throw new Error(error.message)

  await logAction('create', data.id)
  revalidatePath('/admin/categories')
  revalidatePath('/')
  redirect(`/admin/categories/${data.id}`)
}

export async function updateCategory(id: string, formData: FormData) {
  await requireAdmin()
  const supabase = createClient()

  const name = String(formData.get('name') || '').trim()
  const slug = slugify(String(formData.get('slug') || name))

  const { error } = await supabase
    .from('categories')
    .update({
      name,
      slug,
      description: String(formData.get('description') || '') || null,
      icon: String(formData.get('icon') || '') || null,
      image: String(formData.get('image') || '') || null,
      sort_order: Number(formData.get('sort_order') || 0),
      visible: formData.get('visible') === 'on'
    })
    .eq('id', id)

  if (error) throw new Error(error.message)

  await logAction('update', id)
  revalidatePath('/admin/categories')
  revalidatePath(`/admin/categories/${id}`)
  revalidatePath('/')
}

export async function deleteCategory(id: string) {
  await requireAdmin()
  const supabase = createClient()
  const { error } = await supabase.from('categories').delete().eq('id', id)
  if (error) throw new Error(error.message)
  await logAction('delete', id)
  revalidatePath('/admin/categories')
  revalidatePath('/')
  redirect('/admin/categories')
}

export async function toggleCategoryVisibility(id: string, visible: boolean) {
  await requireAdmin()
  const supabase = createClient()
  const { error } = await supabase.from('categories').update({ visible }).eq('id', id)
  if (error) throw new Error(error.message)
  await logAction(visible ? 'show' : 'hide', id)
  revalidatePath('/admin/categories')
  revalidatePath('/')
}

export async function reorderCategories(orderedIds: string[]) {
  await requireAdmin()
  const supabase = createClient()
  await Promise.all(
    orderedIds.map((id, index) => supabase.from('categories').update({ sort_order: index }).eq('id', id))
  )
  revalidatePath('/admin/categories')
  revalidatePath('/')
}
