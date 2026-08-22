'use client'

import { useState } from 'react'
import { PasswordGenerator } from '@/components/admin/password-generator'
import { DeleteButton } from '@/components/admin/delete-button'
import { removeAdmin, resetAdminPassword, changeAdminEmail } from '@/lib/actions/admins'
import { formatDate } from '@/lib/utils'
import type { Profile } from '@/types/database'

export function AdminRow({ admin, currentUserId }: { admin: Profile; currentUserId: string }) {
  const [mode, setMode] = useState<'none' | 'password' | 'email'>('none')
  const [error, setError] = useState<string | null>(null)

  async function handlePassword(formData: FormData) {
    setError(null)
    try {
      await resetAdminPassword(admin.id, formData)
      setMode('none')
    } catch (e: any) {
      setError(e.message)
    }
  }

  async function handleEmail(formData: FormData) {
    setError(null)
    try {
      await changeAdminEmail(admin.id, formData)
      setMode('none')
    } catch (e: any) {
      setError(e.message)
    }
  }

  return (
    <div className="border-b border-slate-100 py-4 last:border-0 dark:border-white/5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-medium text-slate-800 dark:text-slate-100">
            {admin.email} {admin.id === currentUserId && <span className="ml-2 text-xs text-aqua-600 dark:text-aqua-400">(ty)</span>}
          </p>
          <p className="text-xs text-slate-400">Vytvořeno {formatDate(admin.created_at)}</p>
        </div>
        <div className="flex gap-3 text-sm">
          <button onClick={() => setMode(mode === 'email' ? 'none' : 'email')} className="text-aqua-600 hover:underline dark:text-aqua-400">
            Změnit email
          </button>
          <button onClick={() => setMode(mode === 'password' ? 'none' : 'password')} className="text-aqua-600 hover:underline dark:text-aqua-400">
            Obnovit heslo
          </button>
          {admin.id !== currentUserId && (
            <DeleteButton id={admin.id} action={removeAdmin} label="Odebrat" confirmText="Opravdu odebrat tohoto administrátora?" />
          )}
        </div>
      </div>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      {mode === 'password' && (
        <form action={handlePassword} className="mt-3 flex flex-col gap-2 rounded-lg bg-slate-50 p-3 dark:bg-white/5">
          <PasswordGenerator inputName="password" />
          <button type="submit" className="btn-primary self-start !px-3 !py-1.5 text-xs">
            Uložit nové heslo
          </button>
        </form>
      )}

      {mode === 'email' && (
        <form action={handleEmail} className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 p-3 dark:bg-white/5">
          <input type="email" name="email" defaultValue={admin.email} required className="input" />
          <button type="submit" className="btn-primary shrink-0 !px-3 !py-1.5 text-xs">
            Uložit
          </button>
        </form>
      )}
    </div>
  )
}
