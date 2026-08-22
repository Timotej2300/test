import { Breadcrumbs } from '@/components/breadcrumbs'
import { CategoryForm } from '@/components/admin/category-form'
import { createCategory } from '@/lib/actions/categories'

export default function NewCategoryPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">Vytvořit kategorii</h1>
      <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">Nová kategorie se ihned objeví na Wiki, pokud je viditelná.</p>
      <div className="card p-6">
        <CategoryForm action={createCategory} />
      </div>
    </div>
  )
}
