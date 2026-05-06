'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { Eye, EyeOff, Pencil, Trash2 } from 'lucide-react'
import { deleteArticle, toggleArticlePublish } from '@/lib/actions/article.actions'

type ArticleActionsProps = {
  id: string
  isPublished: boolean
  title: string
}

export function ArticleActions({ id, isPublished, title }: ArticleActionsProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function runPublishToggle() {
    startTransition(async () => {
      await toggleArticlePublish(id, isPublished)
      router.refresh()
    })
  }

  function runDelete() {
    const confirmed = window.confirm(`Delete "${title}"? This article will be removed from public and admin lists.`)
    if (!confirmed) {
      return
    }

    startTransition(async () => {
      await deleteArticle(id)
      router.refresh()
    })
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <Link
        className="grid size-9 place-items-center rounded-md border border-slate-300 text-slate-700"
        href={`/admin/articles/${id}`}
        title="Edit article"
      >
        <Pencil size={16} />
      </Link>
      <button
        className="grid size-9 place-items-center rounded-md border border-slate-300 text-slate-700 disabled:opacity-50"
        disabled={isPending}
        onClick={runPublishToggle}
        title={isPublished ? 'Unpublish article' : 'Publish article'}
        type="button"
      >
        {isPublished ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
      <button
        className="grid size-9 place-items-center rounded-md border border-red-200 text-red-700 disabled:opacity-50"
        disabled={isPending}
        onClick={runDelete}
        title="Delete article"
        type="button"
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}
