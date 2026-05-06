import Link from 'next/link'
import { Plus } from 'lucide-react'
import { ArticleActions } from '@/components/admin/ArticleActions'
import { getAdminArticles } from '@/lib/queries/articles'
import { formatDate } from '@/lib/utils/formatDate'

export default async function AdminArticlesPage() {
  const { data: articles, error } = await getAdminArticles()

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Editorial content</p>
          <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Articles</h1>
        </div>
        <Link className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white" href="/admin/articles/new">
          <Plus size={18} />
          New article
        </Link>
      </div>

      {error ? (
        <div className="mt-8 rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          Could not load articles: {error.message}
        </div>
      ) : null}

      {!error && (articles ?? []).length === 0 ? (
        <section className="mt-8 rounded-md border border-dashed border-slate-300 bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-sarani-ink">No articles yet</h2>
          <p className="mt-2 text-sm text-slate-600">Create an article, link it to an issue, and save TipTap content as JSON.</p>
          <Link className="mt-5 inline-flex rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white" href="/admin/articles/new">
            Create article
          </Link>
        </section>
      ) : null}

      {!error && (articles ?? []).length > 0 ? (
        <section className="mt-8 overflow-hidden rounded-md border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Article</th>
                <th className="px-5 py-3">Issue</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Updated</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(articles ?? []).map((article) => {
                const issue = Array.isArray(article.issue) ? article.issue[0] : article.issue
                return (
                  <tr key={article.id}>
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-semibold text-slate-900">{article.title}</p>
                        <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                          {article.excerpt || `${article.author_name} · ${article.read_time_minutes ?? 5} min read`}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {issue ? `${issue.issue_number ? `Issue ${issue.issue_number} - ` : ''}${issue.title}` : 'No issue'}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700">
                          {article.is_published ? 'Published' : 'Draft'}
                        </span>
                        {article.is_featured ? (
                          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                            Featured
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {article.updated_at ? formatDate(article.updated_at) : 'No date'}
                    </td>
                    <td className="px-5 py-4">
                      <ArticleActions id={article.id} isPublished={Boolean(article.is_published)} title={article.title} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      ) : null}
    </main>
  )
}
