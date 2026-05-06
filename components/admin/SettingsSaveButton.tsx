'use client'

import { useFormStatus } from 'react-dom'
import { Save, Loader2 } from 'lucide-react'

export function SettingsSaveButton() {
  const { pending } = useFormStatus()

  return (
    <button
      className="rounded-md bg-sarani-leaf px-8 py-3 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors shadow-md flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
      type="submit"
      disabled={pending}
    >
      {pending ? (
        <>
          <Loader2 size={18} className="animate-spin" />
          Saving...
        </>
      ) : (
        <>
          <Save size={18} />
          Save All Settings
        </>
      )}
    </button>
  )
}
