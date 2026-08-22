function extractHeadings(content: string) {
  const lines = content.split('\n')
  const headings: { id: string; text: string; level: number }[] = []
  for (const line of lines) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (!match) continue
    const level = match[1].length
    const text = match[2].trim()
    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
    headings.push({ id, text, level })
  }
  return headings
}

export function TableOfContents({ content }: { content: string }) {
  const headings = extractHeadings(content)
  if (headings.length < 2) return null

  return (
    <div className="card p-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Obsah článku</p>
      <ul className="space-y-1.5 text-sm">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? 'ml-3' : ''}>
            <a href={`#${h.id}`} className="text-slate-600 transition-colors hover:text-aqua-600 dark:text-slate-400 dark:hover:text-aqua-400">
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
