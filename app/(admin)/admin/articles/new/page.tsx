import { ArticleForm } from '@/components/admin/ArticleForm'
import { getAdminIssues } from '@/lib/queries/issues'

export default async function NewArticlePage() {
  const { data: issues } = await getAdminIssues()

  return (
    <main className="py-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Editorial content</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">New Article</h1>
        <p className="mt-2 text-sm text-slate-600">Write article content, attach it to an issue, and save TipTap JSON to the database.</p>
      </div>
      <div className="mt-8">
        <ArticleForm issues={issues ?? []} />
      </div>
    </main>
  )
}
