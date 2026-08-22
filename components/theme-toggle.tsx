'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from '@/components/theme-provider'

const options: { value: 'light' | 'dark' | 'system'; label: string; icon: string }[] = [
  { value: 'light', label: 'Světlý', icon: '☀️' },
  { value: 'dark', label: 'Tmavý', icon: '🌙' },
  { value: 'system', label: 'Systémový', icon: '🖥️' }
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const current = options.find((o) => o.value === theme) ?? options[2]

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Změnit motiv"
        className="btn-secondary !px-3 !py-2"
      >
        <span aria-hidden>{current.icon}</span>
        <span className="hidden sm:inline">{current.label}</span>
      </button>
      {open && (
        <div className="card absolute right-0 z-50 mt-2 w-44 animate-fadeUp overflow-hidden p-1">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setTheme(opt.value)
                setOpen(false)
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-aqua-50 dark:hover:bg-white/5 ${
                theme === opt.value ? 'text-aqua-600 dark:text-aqua-400 font-medium' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <span aria-hidden>{opt.icon}</span>
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
