'use client'

import { useState } from 'react'
import { generatePassword } from '@/lib/utils'

export function PasswordGenerator({
  inputName = 'password'
}: {
  inputName?: string
}) {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(16)
  const [copied, setCopied] = useState(false)

  function handleGenerate() {
    const next = generatePassword(length, { upper: true, lower: true, numbers: true, symbols: true })
    setPassword(next)
  }

  async function handleCopy() {
    if (!password) return
    await navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          name={inputName}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input font-mono"
          placeholder="Vygenerované heslo"
          required
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          Délka
          <input
            type="number"
            min={12}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="input w-16 !py-1"
          />
        </label>
        <button type="button" onClick={handleGenerate} className="btn-secondary !px-3 !py-1.5 text-xs">
          Vygenerovat
        </button>
        <button type="button" onClick={handleCopy} className="btn-secondary !px-3 !py-1.5 text-xs">
          {copied ? 'Zkopírováno' : 'Kopírovat heslo'}
        </button>
      </div>
    </div>
  )
}
