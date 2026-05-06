import Link from 'next/link'
import { createCategory, updateCategory } from '@/lib/actions/category.actions'

type CategoryFormProps = {
  category?: {
    id: string
    name: string
    description: string | null
    color: string | null
  }
}

export function CategoryForm({ category }: CategoryFormProps) {
  const isEditing = Boolean(category)

  async function action(formData: FormData) {
    'use server'
    if (category) {
      await updateCategory(category.id, formData)
    } else {
      await createCategory(formData)
    }
  }

  return (
    <form action={action} className="space-y-6 rounded-md border border-slate-200 bg-white p-6">
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Name
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
            defaultValue={category?.name}
            name="name"
            placeholder="e.g. Culture, Technology"
            required
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Color (Hex)
          <input
            className="mt-2 h-10 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
            defaultValue={category?.color ?? '#8B5CF6'}
            name="color"
            type="color"
          />
        </label>
      </div>
      
      <label className="block text-sm font-medium text-slate-700">
        Description
        <textarea
          className="mt-2 min-h-32 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
          defaultValue={category?.description ?? ''}
          name="description"
          placeholder="What kind of articles belong here?"
        />
      </label>

      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-6">
        <Link 
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors" 
          href="/admin/categories"
        >
          Cancel
        </Link>
        <button 
          className="rounded-md bg-sarani-leaf px-6 py-2 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors shadow-sm" 
          type="submit"
        >
          {isEditing ? 'Update category' : 'Create category'}
        </button>
      </div>
    </form>
  )
}
