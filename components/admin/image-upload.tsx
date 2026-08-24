'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function ImageUpload({
  name,
  defaultValue = '',
  label = 'Obrázek (URL)'
}: {
  name: string
  defaultValue?: string
  label?: string
}) {
  const [url, setUrl] = useState(defaultValue)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleFile(file: File) {
    setUploading(true)
    setError(null)
    try {
      const supabase = createClient()
      const ext = file.name.split('.').pop()
      const path = `${crypto.randomUUID()}.${ext}`
      const { error: uploadError } = await supabase.storage.from('wiki-images').upload(path, file, {
        cacheControl: '3600',
        upsert: false
      })
      if (uploadError) throw new Error(uploadError.message)
      const { data } = supabase.storage.from('wiki-images').getPublicUrl(path)
      setUrl(data.publicUrl)
    } catch (e: any) {
      setError(e.message || 'Nahrání obrázku se nezdařilo')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{label}</label>
      <div className="flex gap-2">
        <input name={name} value={url} onChange={(e) => setUrl(e.target.value)} className="input" placeholder="https://..." />
        <label className="btn-secondary shrink-0 cursor-pointer">
          {uploading ? 'Nahrávám...' : 'Nahrát'}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
        </label>
      </div>
      {url && (
        <img src={url} alt="" className="mt-2 h-24 w-auto rounded-lg border border-slate-200 object-cover dark:border-white/10" />
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}
