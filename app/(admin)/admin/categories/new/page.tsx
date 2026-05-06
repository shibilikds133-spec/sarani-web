import { CategoryForm } from '@/components/admin/CategoryForm'

export default function NewCategoryPage() {
  return (
    <main className="py-8 max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Taxonomy</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">New Category</h1>
      </div>
      <CategoryForm />
    </main>
  )
}
