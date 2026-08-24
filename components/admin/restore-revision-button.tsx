'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { restoreArticleRevision } from '@/lib/actions/articles'

export function RestoreRevisionButton({ articleId, revisionId }: { articleId: string; revisionId: string }) {
  const [confirming, setConfirming] = useState(false)
  const [pending, startTransition] = useTransition()
  const router = useRouter()

  function handleRestore() {
    startTransition(async () => {
      await restoreArticleRevision(articleId, revisionId)
      router.push(`/admin/articles/${articleId}`)
    })
  }

  if (confirming) {
    return (
      <div className="flex shrink-0 items-center gap-2 text-xs">
        <button onClick={handleRestore} disabled={pending} className="font-medium text-aqua-600 hover:underline dark:text-aqua-400">
          {pending ? 'Obnovuji...' : 'Ano, obnovit'}
        </button>
        <button onClick={() => setConfirming(false)} className="text-slate-400 hover:underline">
          Zrušit
        </button>
      </div>
    )
  }

  return (
    <button onClick={() => setConfirming(true)} className="shrink-0 text-sm text-aqua-600 hover:underline dark:text-aqua-400">
      Obnovit
    </button>
  )
}
