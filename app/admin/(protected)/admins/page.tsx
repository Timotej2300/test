import { createClient } from '@/lib/supabase/server'
import { AddAdminForm } from '@/components/admin/add-admin-form'
import { AdminRow } from '@/components/admin/admin-row'

export default async function AdminsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: admins } = await supabase.from('profiles').select('*').order('created_at', { ascending: true })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Administrátoři</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Spravuj přístup do administrace.</p>
        </div>
        <AddAdminForm />
      </div>

      <div className="card p-5">
        {(admins ?? []).map((a) => (
          <AdminRow key={a.id} admin={a} currentUserId={user?.id ?? ''} />
        ))}
        {(admins ?? []).length === 0 && <p className="py-4 text-center text-slate-400">Žádní administrátoři.</p>}
      </div>
    </div>
  )
}
