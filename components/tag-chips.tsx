import Link from 'next/link'
import type { Tag } from '@/types/database'

export function TagChips({ tags }: { tags: Tag[] }) {
  if (tags.length === 0) return null
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Link
          key={tag.id}
          href={`/wiki/tag/${tag.slug}`}
          className="rounded-full border border-aqua-200 bg-aqua-50 px-3 py-1 text-xs font-medium text-aqua-700 transition-colors hover:border-aqua-400 dark:border-aqua-800/60 dark:bg-aqua-950/30 dark:text-aqua-300"
        >
          #{tag.name}
        </Link>
      ))}
    </div>
  )
}
