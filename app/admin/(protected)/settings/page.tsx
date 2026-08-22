import { createClient } from '@/lib/supabase/server'
import { updateSettings } from '@/lib/actions/settings'
import { SettingsForm } from '@/components/admin/settings-form'

export default async function SettingsPage() {
  const supabase = createClient()
  const { data: settings } = await supabase.from('site_settings').select('*').eq('id', 1).single()

  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">Nastavení</h1>
      <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">Základní informace a vzhled Wiki.</p>
      <div className="card p-6">
        <SettingsForm settings={settings} action={updateSettings} />
      </div>
    </div>
  )
}
