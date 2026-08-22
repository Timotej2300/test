'use client'

import { useState } from 'react'
import { PasswordGenerator } from '@/components/admin/password-generator'
import { addAdmin } from '@/lib/actions/admins'

export function AddAdminForm() {
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [open, setOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    setError(null)
    setPending(true)
    try {
      await addAdmin(formData)
      setOpen(false)
      ;(document.getElementById('add-admin-form') as HTMLFormElement)?.reset()
    } catch (e: any) {
      setError(e.message || 'Něco se pokazilo')
    } finally {
      setPending(false)
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="btn-primary">
        + Přidat administrátora
      </button>
    )
  }

  return (
    <div className="card p-5">
      <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Nový administrátor</h2>
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}
      <form id="add-admin-form" action={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Email</label>
          <input type="email" name="email" required className="input" placeholder="jmeno@nationcraft.cz" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Heslo</label>
          <PasswordGenerator inputName="password" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Potvrzení hesla</label>
          <input type="text" name="password_confirm" required className="input font-mono" placeholder="Zopakuj heslo" />
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={pending} className="btn-primary">
            {pending ? 'Ukládám...' : 'Vytvořit administrátora'}
          </button>
          <button type="button" onClick={() => setOpen(false)} className="btn-secondary">
            Zrušit
          </button>
        </div>
      </form>
    </div>
  )
}
