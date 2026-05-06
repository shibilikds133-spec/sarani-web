import Link from 'next/link'
import { Plus } from 'lucide-react'
import { IssueActions } from '@/components/admin/IssueActions'
import { getAdminIssues } from '@/lib/queries/issues'
import { formatDate } from '@/lib/utils/formatDate'

export default async function AdminIssuesPage() {
  const { data: issues, error } = await getAdminIssues()

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Magazine editions</p>
          <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Issues</h1>
        </div>
        <Link className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white" href="/admin/issues/new">
          <Plus size={18} />
          New issue
        </Link>
      </div>

      {error ? (
        <div className="mt-8 rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          Could not load issues: {error.message}
        </div>
      ) : null}

      {!error && (issues ?? []).length === 0 ? (
        <section className="mt-8 rounded-md border border-dashed border-slate-300 bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-sarani-ink">No issues yet</h2>
          <p className="mt-2 text-sm text-slate-600">Create the first magazine edition before adding issue-linked articles.</p>
          <Link className="mt-5 inline-flex rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white" href="/admin/issues/new">
            Create issue
          </Link>
        </section>
      ) : null}

      {!error && (issues ?? []).length > 0 ? (
        <section className="mt-8 overflow-hidden rounded-md border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Issue</th>
                <th className="px-5 py-3">Slug</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Updated</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(issues ?? []).map((issue) => (
                <tr key={issue.id}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid size-12 place-items-center rounded-md border border-slate-200 bg-sarani-paper text-sm font-semibold text-sarani-leaf">
                        {issue.issue_number ?? '-'}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{issue.title}</p>
                        <p className="mt-1 line-clamp-1 text-xs text-slate-500">{issue.description ?? 'No description'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-xs text-slate-600">{issue.slug}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700">
                      {issue.is_published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {issue.updated_at ? formatDate(issue.updated_at) : 'No date'}
                  </td>
                  <td className="px-5 py-4">
                    <IssueActions id={issue.id} isPublished={Boolean(issue.is_published)} title={issue.title} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
    </main>
  )
}
