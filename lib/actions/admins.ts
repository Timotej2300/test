'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { requireAdmin } from '@/lib/auth'

async function logAction(action: string, entityId: string | null) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  await supabase.from('audit_logs').insert({
    admin_id: user?.id ?? null,
    action,
    entity_type: 'admin',
    entity_id: entityId
  })
}

export async function addAdmin(formData: FormData) {
  await requireAdmin()
  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '')
  const confirm = String(formData.get('password_confirm') || '')

  if (!email || !password) throw new Error('Email a heslo jsou povinné')
  if (password !== confirm) throw new Error('Hesla se neshodují')
  if (password.length < 10) throw new Error('Heslo musí mít alespoň 10 znaků')

  const admin = createAdminClient()
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true
  })

  if (error) throw new Error(error.message)

  await admin.from('profiles').upsert({ id: data.user.id, email, role: 'admin' })

  await logAction('create', data.user.id)
  revalidatePath('/admin/admins')
}

export async function removeAdmin(id: string) {
  await requireAdmin()
  const admin = createAdminClient()
  const { error } = await admin.auth.admin.deleteUser(id)
  if (error) throw new Error(error.message)
  await logAction('delete', id)
  revalidatePath('/admin/admins')
}

export async function resetAdminPassword(id: string, formData: FormData) {
  await requireAdmin()
  const password = String(formData.get('password') || '')
  if (password.length < 10) throw new Error('Heslo musí mít alespoň 10 znaků')

  const admin = createAdminClient()
  const { error } = await admin.auth.admin.updateUserById(id, { password })
  if (error) throw new Error(error.message)
  await logAction('reset_password', id)
  revalidatePath('/admin/admins')
}

export async function changeAdminEmail(id: string, formData: FormData) {
  await requireAdmin()
  const email = String(formData.get('email') || '').trim()
  if (!email) throw new Error('Email je povinný')

  const admin = createAdminClient()
  const { error } = await admin.auth.admin.updateUserById(id, { email })
  if (error) throw new Error(error.message)

  await admin.from('profiles').update({ email }).eq('id', id)
  await logAction('change_email', id)
  revalidatePath('/admin/admins')
}

export async function listAdmins() {
  await requireAdmin()
  const admin = createAdminClient()
  const { data, error } = await admin
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw new Error(error.message)
  return data
}
