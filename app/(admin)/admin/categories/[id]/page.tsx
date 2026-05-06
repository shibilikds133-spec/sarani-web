import { notFound } from 'next/navigation'
import { getCategory } from '@/lib/queries/category'
import { CategoryForm } from '@/components/admin/CategoryForm'

type EditCategoryPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditCategoryPage({ params }: EditCategoryPageProps) {
  const { id } = await params
  const category = await getCategory(id)

  if (!category) {
    notFound()
  }

  return (
    <main className="py-8 max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Taxonomy</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Edit Category</h1>
        <p className="mt-1 text-sm text-slate-500">Updating: {category.name}</p>
      </div>
      <CategoryForm category={category} />
    </main>
  )
}
