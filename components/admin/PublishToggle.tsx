<<<<<<< HEAD
=======
'use client'

>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
export function PublishToggle({ isPublished }: { isPublished: boolean }) {
  return (
    <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700">
      {isPublished ? 'Published' : 'Draft'}
    </span>
  )
}
