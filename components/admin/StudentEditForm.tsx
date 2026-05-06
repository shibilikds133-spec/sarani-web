'use client'

import { updateStudentProfile, deleteStudentAccount } from '@/lib/actions/student.actions'
import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { User, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default function StudentEditForm({ id, profile }: { id: string, profile: any }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this account?')) return
    
    startTransition(async () => {
      const res = await deleteStudentAccount(id)
      if (res?.error) {
        alert(res.error)
      } else {
        router.push('/admin/students')
      }
    })
  }

  async function handleUpdate(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const res = await updateStudentProfile(id, formData)
      if (res?.error) {
        setError(res.error)
      } else {
        router.push('/admin/students')
      }
    })
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <button
          onClick={handleDelete}
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors disabled:opacity-50"
        >
          <Trash2 size={16} />
          {isPending ? 'Deleting...' : 'Delete Account'}
        </button>
      </div>

      <form action={handleUpdate} className="space-y-5 rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <label className="block text-sm font-medium text-slate-700">
          Full Name *
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
            name="full_name"
            defaultValue={profile.full_name || ''}
            required
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Email (Read-only)
          <input
            className="mt-2 w-full rounded-md border border-slate-100 bg-slate-50 px-3 py-2 text-slate-500 cursor-not-allowed"
            value={profile.email || ''}
            disabled
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Roll Number *
            <input
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
              name="roll_number"
              defaultValue={profile.roll_number || ''}
              required
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Class
            <input
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
              name="class_name"
              defaultValue={profile.class_name || ''}
            />
          </label>
        </div>

        <label className="block text-sm font-medium text-slate-700">
          School Name
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
            name="school_name"
            defaultValue={profile.school_name || ''}
          />
        </label>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <Link href="/admin/students" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">
            Cancel
          </Link>
          <button
            className="rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors disabled:opacity-60"
            type="submit"
            disabled={isPending}
          >
            {isPending ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
