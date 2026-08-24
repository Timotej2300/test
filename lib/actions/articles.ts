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

async function syncArticleTags(articleId: string, rawTags: string) {
  const supabase = createClient()
  const names = Array.from(
    new Set(
      rawTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    )
  )

  await supabase.from('article_tags').delete().eq('article_id', articleId)
  if (names.length === 0) return

  const tagIds: string[] = []
  for (const name of names) {
    const slug = slugify(name)
    const { data: existing } = await supabase.from('tags').select('id').eq('slug', slug).maybeSingle()
    if (existing) {
      tagIds.push(existing.id)
    } else {
      const { data: created, error } = await supabase.from('tags').insert({ name, slug }).select('id').single()
      if (!error && created) tagIds.push(created.id)
    }
  }

  if (tagIds.length > 0) {
    await supabase.from('article_tags').insert(tagIds.map((tagId) => ({ article_id: articleId, tag_id: tagId })))
  }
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

  await syncArticleTags(data.id, String(formData.get('tags') || ''))
  await logAction('create', data.id)
  revalidatePath('/admin/articles')
  revalidatePath('/')
  redirect(`/admin/articles/${data.id}`)
}

export async function updateArticle(id: string, formData: FormData) {
  const { user } = await requireAdmin()
  const supabase = createClient()

  const { data: current } = await supabase
    .from('articles')
    .select('title, description, content')
    .eq('id', id)
    .single()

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

  if (current) {
    await supabase.from('article_revisions').insert({
      article_id: id,
      title: current.title,
      description: current.description,
      content: current.content,
      edited_by: user.id
    })
  }

  await syncArticleTags(id, String(formData.get('tags') || ''))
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

export async function reorderArticles(orderedIds: string[]) {
  await requireAdmin()
  const supabase = createClient()
  await Promise.all(
    orderedIds.map((id, index) => supabase.from('articles').update({ sort_order: index }).eq('id', id))
  )
  revalidatePath('/admin/categories')
  revalidatePath('/')
}

export async function restoreArticleRevision(articleId: string, revisionId: string) {
  const { user } = await requireAdmin()
  const supabase = createClient()

  const { data: revision } = await supabase
    .from('article_revisions')
    .select('title, description, content')
    .eq('id', revisionId)
    .single()

  if (!revision) throw new Error('Verze nebyla nalezena')

  const { data: current } = await supabase
    .from('articles')
    .select('title, description, content')
    .eq('id', articleId)
    .single()

  if (current) {
    await supabase.from('article_revisions').insert({
      article_id: articleId,
      title: current.title,
      description: current.description,
      content: current.content,
      edited_by: user.id
    })
  }

  const { error } = await supabase
    .from('articles')
    .update({
      title: revision.title,
      description: revision.description,
      content: revision.content
    })
    .eq('id', articleId)

  if (error) throw new Error(error.message)

  await logAction('restore_revision', articleId)
  revalidatePath(`/admin/articles/${articleId}`)
  revalidatePath('/')
}
