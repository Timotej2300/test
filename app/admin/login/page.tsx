import { login } from '@/lib/actions/auth'

export default function AdminLoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="crafting-grid flex min-h-screen items-center justify-center px-4">
      <div className="card w-full max-w-sm p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-2xl text-white">
            ⛏
          </span>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Administrace</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">NationCraft Wiki</p>
        </div>

        {searchParams.error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400">
            Nesprávný email nebo heslo.
          </div>
        )}

        <form action={login} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Email</label>
            <input type="email" name="email" required className="input" placeholder="admin@nationcraft.cz" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Heslo</label>
            <input type="password" name="password" required className="input" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-primary mt-2 w-full">
            Přihlásit se
          </button>
        </form>
      </div>
    </div>
  )
}
