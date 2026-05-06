'use client'

import { useFormStatus } from 'react-dom'
import { Upload, Loader2 } from 'lucide-react'

export function MediaUploadButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sarani-leaf/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {pending ? (
        <>
          <Loader2 size={18} className="animate-spin" />
          Uploading...
        </>
      ) : (
        <>
          <Upload size={18} />
          Upload
        </>
      )}
    </button>
  )
}
