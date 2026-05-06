import { notFound } from 'next/navigation'
import { IssueForm } from '@/components/admin/IssueForm'
import { getAdminIssueById } from '@/lib/queries/issues'

type EditIssuePageProps = {
  params: Promise<{ id: string }>
}

export default async function EditIssuePage({ params }: EditIssuePageProps) {
  const { id } = await params
  const { data: issue } = await getAdminIssueById(id)

  if (!issue) {
    notFound()
  }

  return (
    <main className="py-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Magazine editions</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Edit Issue</h1>
        <p className="mt-2 text-sm text-slate-600">Update issue metadata, cover URL, and publication details.</p>
      </div>
      <div className="mt-8">
        <IssueForm issue={issue} />
      </div>
    </main>
  )
}
