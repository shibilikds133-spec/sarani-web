'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { Eye, EyeOff, Pencil, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { deleteIssue, toggleIssuePublish } from '@/lib/actions/issue.actions'

type IssueActionsProps = {
  id: string
  isPublished: boolean
  title: string
}

export function IssueActions({ id, isPublished, title }: IssueActionsProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function runPublishToggle() {
    startTransition(async () => {
      await toggleIssuePublish(id, isPublished)
      router.refresh()
    })
  }

  function runDelete() {
    const confirmed = window.confirm(`Delete "${title}"? Articles linked to this issue will become unlinked.`)
    if (!confirmed) {
      return
    }

    startTransition(async () => {
      await deleteIssue(id)
      router.refresh()
    })
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <Link
        className="grid size-9 place-items-center rounded-md border border-slate-300 text-slate-700"
        href={`/admin/issues/${id}`}
        title="Edit issue"
      >
        <Pencil size={16} />
      </Link>
      <button
        className="grid size-9 place-items-center rounded-md border border-slate-300 text-slate-700 disabled:opacity-50"
        disabled={isPending}
        onClick={runPublishToggle}
        title={isPublished ? 'Unpublish issue' : 'Publish issue'}
        type="button"
      >
        {isPublished ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
      <button
        className="grid size-9 place-items-center rounded-md border border-red-200 text-red-700 disabled:opacity-50"
        disabled={isPending}
        onClick={runDelete}
        title="Delete issue"
        type="button"
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}
