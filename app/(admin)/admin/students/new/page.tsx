'use client'

import { createStudentAccount } from '@/lib/actions/student.actions'
import { useState, useTransition } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Copy, Check } from 'lucide-react'

export default function NewStudentPage() {
  const [result, setResult] = useState<{ success?: boolean; email?: string; password?: string; userId?: string; error?: string } | null>(null)
  const [isPending, startTransition] = useTransition()
  const [copied, setCopied] = useState(false)
  const [showPass, setShowPass] = useState(false)

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const res = await createStudentAccount(formData)
      setResult(res)
    })
  }

  function copyCredentials() {
    if (!result?.email) return
    navigator.clipboard.writeText(`Email: ${result.email}\nPassword: ${result.password}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (result?.success) {
    return (
      <main className="py-8 max-w-lg">
        <div className="rounded-md border border-green-200 bg-green-50 p-6">
          <h2 className="text-lg font-bold text-green-800 mb-4">✅ Student Account Created!</h2>
          <p className="text-sm text-green-700 mb-6">Share these credentials with the student. They can login at <strong>/login</strong>.</p>
          <div className="bg-white rounded-md border border-green-300 p-4 font-mono text-sm space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Email:</span>
              <span className="font-semibold text-slate-900">{result.email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Password:</span>
              <span className={`font-semibold text-slate-900 ${showPass ? '' : 'tracking-widest'}`}>
                {showPass ? result.password : '••••••••'}
              </span>
              <button onClick={() => setShowPass(!showPass)} className="ml-2 text-slate-400 hover:text-slate-700">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={copyCredentials}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Credentials'}
            </button>
            <Link href="/admin/students" className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors">
              Back to Students
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="py-8 max-w-lg">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Student Management</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Create Student Account</h1>
        <p className="mt-2 text-sm text-slate-500">
          A login email and password will be auto-generated from the roll number.
        </p>
      </div>

      <form action={handleSubmit} className="space-y-5 rounded-md border border-slate-200 bg-white p-6">
        {result?.error && (
          <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{result.error}</div>
        )}

        <label className="block text-sm font-medium text-slate-700">
          Full Name *
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
            name="full_name"
            placeholder="e.g. Ahmed Rahul"
            required
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Roll Number *
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
            name="roll_number"
            placeholder="e.g. KV2025-042"
            required
          />
          <span className="text-xs text-slate-400 mt-1 block">Login email: &lt;roll&gt;@sarani.local · Password: sarani@&lt;roll&gt;</span>
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            School Name
            <input
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
              name="school_name"
              placeholder="e.g. Govt. HS Kozhikode"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Class
            <input
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
              name="class_name"
              placeholder="e.g. 10-B"
            />
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <Link href="/admin/students" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">
            Cancel
          </Link>
          <button
            className="rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors disabled:opacity-60"
            type="submit"
            disabled={isPending}
          >
            {isPending ? 'Creating...' : 'Create Student'}
          </button>
        </div>
      </form>
    </main>
  )
}
