'use client'

import { useState } from 'react'

export function ServerIpBadge({ ip }: { ip: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(ip)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 rounded-lg border border-aqua-200 bg-white px-4 py-2.5 font-mono text-sm text-aqua-700 shadow-sm transition-colors hover:border-aqua-400 dark:border-aqua-800/60 dark:bg-white/5 dark:text-aqua-300"
    >
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      {ip}
      <span className="text-xs text-slate-400">{copied ? 'Zkopírováno' : 'Kopírovat'}</span>
    </button>
  )
}
