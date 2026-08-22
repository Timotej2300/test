'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useState } from 'react'

function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="mc-command">
      <code>{command}</code>
      <button onClick={handleCopy} className="shrink-0 rounded-md bg-aqua-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-aqua-500">
        {copied ? 'Zkopírováno' : 'Kopírovat'}
      </button>
    </div>
  )
}

export function ArticleContent({ content }: { content: string }) {
  return (
    <div className="prose-wiki">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => {
            const text = String(children)
            const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
            return <h2 id={id}>{children}</h2>
          },
          h3: ({ children }) => {
            const text = String(children)
            const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
            return <h3 id={id}>{children}</h3>
          },
          code: ({ className, children, ...props }) => {
            const raw = String(children).replace(/\n$/, '')
            const isCommand = className === 'language-mc' || /^\//.test(raw.trim())
            if (isCommand && !raw.includes('\n')) {
              return <CopyCommand command={raw} />
            }
            return (
              <code className={className} {...props}>
                {children}
              </code>
            )
          },
          img: ({ src, alt }) => (
            <img src={src} alt={alt || ''} className="my-4 rounded-xl2 border border-slate-200 dark:border-white/10" loading="lazy" />
          )
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
