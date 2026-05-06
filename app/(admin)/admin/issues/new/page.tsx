import { IssueForm } from '@/components/admin/IssueForm'

export default function NewIssuePage() {
  return (
    <main className="py-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Magazine editions</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">New Issue</h1>
        <p className="mt-2 text-sm text-slate-600">Create an issue first, then attach articles to it from the article editor.</p>
      </div>
      <div className="mt-8">
        <IssueForm />
      </div>
    </main>
  )
}
