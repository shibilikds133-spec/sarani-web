import { createAdminClient } from '@/lib/supabase/admin'
import { Plus, Tag as TagIcon, Trash2 } from 'lucide-react'
import { createTag, deleteTag } from '@/lib/actions/tag.actions'
import { revalidatePath } from 'next/cache'

async function getTags() {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from('tags')
    .select('*, articles:article_tags(count)')
    .order('name')
  
  return (data || []).map(tag => ({
    ...tag,
    articleCount: tag.articles?.[0]?.count ?? 0
  }))
}

export default async function AdminTagsPage() {
  const tags = await getTags()

  async function handleAddTag(formData: FormData) {
    'use server'
    await createTag(formData)
    revalidatePath('/admin/tags')
  }

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Taxonomy</p>
          <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Tags</h1>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <form action={handleAddTag} className="rounded-md border border-slate-200 bg-white p-5 sticky top-8">
            <h2 className="font-semibold text-sarani-ink mb-4">Add New Tag</h2>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Tag Name
                <input
                  className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                  name="name"
                  placeholder="e.g. History, Science"
                  required
                />
              </label>
              <button 
                className="w-full rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors shadow-sm flex items-center justify-center gap-2" 
                type="submit"
              >
                <Plus size={16} />
                Add Tag
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-md border border-slate-200 bg-white overflow-hidden">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Slug</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Articles</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {tags.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-sm text-slate-500 italic">
                      No tags found.
                    </td>
                  </tr>
                ) : (
                  tags.map((tag) => (
                    <tr key={tag.id} className="hover:bg-slate-50 transition-colors">
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-900 font-medium">
                          <TagIcon size={16} className="text-slate-400" />
                          {tag.name}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">{tag.slug}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-center">
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                          {tag.articleCount}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                        <form action={async () => {
                          'use server'
                          await deleteTag(tag.id)
                          revalidatePath('/admin/tags')
                        }}>
                          <button className="text-slate-400 hover:text-red-500 transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}
