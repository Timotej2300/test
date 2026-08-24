'use client'

import { useEffect, useState } from 'react'
import { rateArticle } from '@/lib/actions/ratings'

export function ArticleRating({
  articleId,
  helpfulYes,
  helpfulNo
}: {
  articleId: string
  helpfulYes: number
  helpfulNo: number
}) {
  const [voted, setVoted] = useState<'yes' | 'no' | null>(null)
  const [counts, setCounts] = useState({ yes: helpfulYes, no: helpfulNo })
  const storageKey = `nc-rating-${articleId}`

  useEffect(() => {
    const stored = localStorage.getItem(storageKey)
    if (stored === 'yes' || stored === 'no') setVoted(stored)
  }, [storageKey])

  async function handleVote(helpful: boolean) {
    if (voted) return
    const next = helpful ? 'yes' : 'no'
    setVoted(next)
    localStorage.setItem(storageKey, next)
    setCounts((c) => (helpful ? { ...c, yes: c.yes + 1 } : { ...c, no: c.no + 1 }))
    try {
      await rateArticle(articleId, helpful)
    } catch {
      setVoted(null)
      localStorage.removeItem(storageKey)
    }
  }

  return (
    <div className="card flex flex-col items-center gap-3 p-6 text-center">
      <p className="font-medium text-slate-800 dark:text-slate-100">Byl tento článek užitečný?</p>
      <div className="flex gap-3">
        <button
          onClick={() => handleVote(true)}
          disabled={!!voted}
          className={`btn-secondary ${voted === 'yes' ? 'border-aqua-500 text-aqua-700 dark:text-aqua-300' : ''}`}
        >
          👍 Ano {counts.yes > 0 && `(${counts.yes})`}
        </button>
        <button
          onClick={() => handleVote(false)}
          disabled={!!voted}
          className={`btn-secondary ${voted === 'no' ? 'border-aqua-500 text-aqua-700 dark:text-aqua-300' : ''}`}
        >
          👎 Ne {counts.no > 0 && `(${counts.no})`}
        </button>
      </div>
      {voted && <p className="text-xs text-slate-400">Děkujeme za zpětnou vazbu.</p>}
    </div>
  )
}
