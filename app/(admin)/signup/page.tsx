'use client'

import { signupAction } from '@/lib/actions/auth.actions'
import { useState, useTransition } from 'react'
import Link from 'next/link'

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const result = await signupAction(formData)
      if (result?.error) {
        setError(result.error)
      } else if (result?.success) {
        setSuccess(true)
      }
    })
  }

  if (success) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
        <div className="rounded-md border border-green-200 bg-green-50 p-6 text-center">
          <h1 className="text-2xl font-semibold text-green-800">Registration Successful!</h1>
          <p className="mt-4 text-sm text-green-700">
            Your account has been created and is currently **pending approval** from the admin.
          </p>
          <p className="mt-2 text-sm text-green-700">
            You will be able to login once your account is approved.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-md bg-sarani-leaf px-6 py-2 font-semibold text-white transition-colors hover:bg-sarani-leaf/90"
          >
            Go to Login
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 py-12">
      <h1 className="text-3xl font-semibold text-sarani-ink">Student Signup</h1>
      <p className="mt-2 text-sm text-slate-500">Create your account to join the Sarani portal.</p>

      <form action={handleSubmit} className="mt-8 space-y-4 rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Full Name *
            <input
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf"
              name="full_name"
              placeholder="e.g. Rahul K"
              required
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Roll Number *
            <input
              className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf"
              name="roll_number"
              placeholder="e.g. BDC2026-001"
              required
            />
          </label>
        </div>

        <label className="block text-sm font-medium text-slate-700">
          School *
          <select
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf bg-white"
            name="school_name"
            required
          >
            <option value="">Select School</option>
            <option value="BUKHARI DA'WA COLLAGE">BUKHARI DA&apos;WA COLLAGE</option>
          </select>
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Class
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf"
            name="class_name"
            placeholder="e.g. 10-A"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Email *
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf"
            name="email"
            placeholder="your@email.com"
            required
            type="email"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Password *
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf"
            name="password"
            required
            type="password"
            minLength={6}
          />
        </label>

        <button
          className="w-full rounded-md bg-sarani-leaf px-4 py-2 font-semibold text-white transition-colors hover:bg-sarani-leaf/90 disabled:opacity-60"
          disabled={isPending}
          type="submit"
        >
          {isPending ? 'Registering...' : 'Sign up'}
        </button>

        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-sarani-leaf hover:underline">
            Login
          </Link>
        </p>
      </form>
    </main>
  )
}
