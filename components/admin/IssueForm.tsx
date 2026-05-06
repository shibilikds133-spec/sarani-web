import Link from 'next/link'
import { createIssue, updateIssue } from '@/lib/actions/issue.actions'

type IssueFormIssue = {
  id: string
  title: string
  description: string | null
  issue_number: number | null
  cover_image_url: string | null
}

type IssueFormProps = {
  issue?: IssueFormIssue
}

export function IssueForm({ issue }: IssueFormProps) {
  const isEditing = Boolean(issue)

  async function action(formData: FormData) {
    'use server'
    if (issue) {
      await updateIssue(issue.id, formData)
      return
    }

    await createIssue(formData)
  }

  return (
    <form action={action} className="space-y-6 rounded-md border border-slate-200 bg-white p-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Title
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
            defaultValue={issue?.title}
            name="title"
            required
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Issue number
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
            defaultValue={issue?.issue_number ?? undefined}
            min="1"
            name="issue_number"
            required
            type="number"
          />
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">
        Description
        <textarea
          className="mt-2 min-h-32 w-full rounded-md border border-slate-300 px-3 py-2"
          defaultValue={issue?.description ?? undefined}
          name="description"
        />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Cover image URL
        <input
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2"
          defaultValue={issue?.cover_image_url ?? undefined}
          name="cover_image_url"
          type="url"
        />
      </label>
      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
        <Link className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" href="/admin/issues">
          Cancel
        </Link>
        <button className="rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white" type="submit">
          {isEditing ? 'Save issue' : 'Create issue'}
        </button>
      </div>
    </form>
  )
}
