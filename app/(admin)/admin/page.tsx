import Link from 'next/link'
import { BookOpen, FileText, Folder, Image, Plus, Settings } from 'lucide-react'
import { getAdminDashboard } from '@/lib/queries/admin'
import { formatDate } from '@/lib/utils/formatDate'
import { MockDataButton } from '@/components/admin/MockDataButton'

const quickActions = [
  { href: '/admin/issues/new', label: 'New issue', icon: BookOpen },
  { href: '/admin/articles/new', label: 'New article', icon: FileText },
  { href: '/admin/categories', label: 'Categories', icon: Folder },
  { href: '/admin/media', label: 'Media library', icon: Image },
]

export default async function AdminDashboardPage() {
  const dashboard = await getAdminDashboard()
  const stats = [
    { label: 'Issues', value: dashboard.counts.issues, detail: `${dashboard.counts.publishedIssues} published` },
    { label: 'Articles', value: dashboard.counts.articles, detail: `${dashboard.counts.publishedArticles} published` },
    { label: 'Categories', value: dashboard.counts.categories, detail: 'Content taxonomy' },
    { label: 'Media', value: dashboard.counts.media, detail: 'Uploaded assets' },
  ]

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Admin portal</p>
          <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <MockDataButton />
          <Link
            className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white"
            href="/admin/articles/new"
          >
            <Plus size={18} />
            New article
          </Link>
        </div>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div className="rounded-md border border-slate-200 bg-white p-5" key={stat.label}>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-sarani-ink">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-500">{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Link
              className="flex items-center gap-3 rounded-md border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800"
              href={action.href}
              key={action.href}
            >
              <span className="grid size-9 place-items-center rounded-md bg-sarani-paper text-sarani-leaf">
                <Icon size={18} />
              </span>
              {action.label}
            </Link>
          )
        })}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-md border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-sarani-ink">Recent Articles</h2>
            <Link className="text-sm font-semibold text-sarani-leaf underline" href="/admin/articles">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {dashboard.recentArticles.length === 0 ? (
              <p className="px-5 py-6 text-sm text-slate-500">No articles yet.</p>
            ) : (
              dashboard.recentArticles.map((article) => (
                <div className="flex items-center justify-between gap-4 px-5 py-4" key={article.id}>
                  <div>
                    <p className="font-medium text-slate-900">{article.title}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {article.updated_at ? formatDate(article.updated_at) : 'No date'}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                    {article.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-md border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-sarani-ink">Recent Issues</h2>
            <Link className="text-sm font-semibold text-sarani-leaf underline" href="/admin/issues">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {dashboard.recentIssues.length === 0 ? (
              <p className="px-5 py-6 text-sm text-slate-500">No issues yet.</p>
            ) : (
              dashboard.recentIssues.map((issue) => (
                <div className="flex items-center justify-between gap-4 px-5 py-4" key={issue.id}>
                  <div>
                    <p className="font-medium text-slate-900">{issue.title}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Issue {issue.issue_number ?? '-'} · {issue.updated_at ? formatDate(issue.updated_at) : 'No date'}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                    {issue.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-md border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-md bg-sarani-paper text-sarani-leaf">
            <Settings size={18} />
          </span>
          <div>
            <h2 className="font-semibold text-sarani-ink">Current Build Order</h2>
            <p className="mt-1 text-sm text-slate-600">Complete admin CMS modules first, then connect public pages.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
