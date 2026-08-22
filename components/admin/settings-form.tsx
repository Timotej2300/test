'use client'

import { useState } from 'react'
import type { SiteSettings } from '@/types/database'

export function SettingsForm({
  settings,
  action
}: {
  settings: SiteSettings
  action: (formData: FormData) => Promise<void>
}) {
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [pending, setPending] = useState(false)

  async function handleSubmit(formData: FormData) {
    setError(null)
    setPending(true)
    try {
      await action(formData)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (e: any) {
      setError(e.message || 'Něco se pokazilo')
    } finally {
      setPending(false)
    }
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Název Wiki</label>
        <input name="site_name" defaultValue={settings.site_name} required className="input" />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Popis</label>
        <textarea name="description" defaultValue={settings.description ?? ''} rows={2} className="input" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">IP serveru</label>
          <input name="server_ip" defaultValue={settings.server_ip ?? ''} className="input" placeholder="play.nationcraft.cz" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Discord URL</label>
          <input name="discord_url" defaultValue={settings.discord_url ?? ''} className="input" placeholder="https://discord.gg/..." />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Web URL</label>
        <input name="website_url" defaultValue={settings.website_url ?? ''} className="input" placeholder="https://nationcraft.cz" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Logo (URL)</label>
          <input name="logo_url" defaultValue={settings.logo_url ?? ''} className="input" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Favicon (URL)</label>
          <input name="favicon_url" defaultValue={settings.favicon_url ?? ''} className="input" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">SEO titulek</label>
        <input name="seo_title" defaultValue={settings.seo_title ?? ''} className="input" />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">SEO popis</label>
        <textarea name="seo_description" defaultValue={settings.seo_description ?? ''} rows={2} className="input" />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Výchozí motiv</label>
        <select name="default_theme" defaultValue={settings.default_theme} className="input">
          <option value="light">White</option>
          <option value="dark">Black</option>
          <option value="system">System</option>
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <input type="checkbox" name="maintenance_mode" defaultChecked={settings.maintenance_mode} className="h-4 w-4 rounded accent-aqua-500" />
        Režim údržby
      </label>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? 'Ukládám...' : 'Uložit'}
        </button>
        {saved && <span className="text-sm text-emerald-600">Uloženo</span>}
      </div>
    </form>
  )
}
