import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'

const actionLabels: Record<string, string> = {
  create: 'Vytvořeno',
  update: 'Upraveno',
  delete: 'Smazáno',
  publish: 'Publikováno',
  unpublish: 'Skryto',
  show: 'Zobrazeno',
  hide: 'Skryto',
  reset_password: 'Obnoveno heslo',
  change_email: 'Změněn email'
}

const entityLabels: Record<string, string> = {
  category: 'Kategorie',
  article: 'Článek',
  admin: 'Administrátor'
}

export default async function AuditLogPage() {
  const supabase = createClient()
  const { data: logs } = await supabase
    .from('audit_logs')
    .select('*, profiles(email)')
    .order('created_at', { ascending: false })
    .limit(200)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Audit log</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Historie akcí administrátorů.</p>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400 dark:border-white/10">
              <th className="px-4 py-3">Administrátor</th>
              <th className="px-4 py-3">Akce</th>
              <th className="px-4 py-3">Typ</th>
              <th className="px-4 py-3">Datum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {(logs ?? []).map((log: any) => (
              <tr key={log.id}>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{log.profiles?.email ?? 'Neznámý'}</td>
                <td className="px-4 py-3 text-slate-500">{actionLabels[log.action] ?? log.action}</td>
                <td className="px-4 py-3 text-slate-500">{entityLabels[log.entity_type] ?? log.entity_type}</td>
                <td className="px-4 py-3 text-slate-400">{formatDate(log.created_at)}</td>
              </tr>
            ))}
            {(logs ?? []).length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                  Zatím žádná zaznamenaná aktivita.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
