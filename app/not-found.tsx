import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="crafting-grid flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="text-6xl">🧱</span>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Stránka nenalezena</h1>
      <p className="max-w-sm text-slate-500 dark:text-slate-400">
        Tento blok jsme na naší mapě nenašli. Zkontroluj adresu nebo se vrať na hlavní stránku Wiki.
      </p>
      <Link href="/" className="btn-primary mt-2">
        Zpět na Wiki
      </Link>
    </div>
  )
}
