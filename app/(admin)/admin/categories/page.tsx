import Link from 'next/link'
import { Plus, Tag, Trash2, Edit2 } from 'lucide-react'
import { getCategoriesWithCounts } from '@/lib/queries/category'
import { deleteCategory } from '@/lib/actions/category.actions'

export default async function AdminCategoriesPage() {
  const categories = await getCategoriesWithCounts()

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Taxonomy</p>
          <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Categories</h1>
        </div>
        <Link
          className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sarani-leaf/90 transition-colors"
          href="/admin/categories/new"
        >
          <Plus size={18} />
          New category
        </Link>
      </div>

      <div className="rounded-md border border-slate-200 bg-white overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Slug</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Color</th>
              <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Articles</th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-sm text-slate-500 italic">
                  No categories found. Create your first category to organize content.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="hover:bg-slate-50 transition-colors">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span 
                        className="size-3 rounded-full" 
                        style={{ backgroundColor: category.color || '#cbd5e1' }}
                      />
                      <span className="font-medium text-slate-900">{category.name}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">{category.slug}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-mono text-slate-500">
                    {category.color || '-'}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-center">
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                      {category.articleCount}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                    <div className="flex justify-end gap-3">
                      <Link 
                        href={`/admin/categories/${category.id}`}
                        className="text-slate-400 hover:text-sarani-leaf transition-colors"
                      >
                        <Edit2 size={18} />
                      </Link>
                      <form action={async () => {
                        'use server'
                        await deleteCategory(category.id)
                      }}>
                        <button className="text-slate-400 hover:text-red-500 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}
