'use client'

import { loginAction } from '@/lib/actions/auth.actions'
import { useState, useTransition } from 'react'
<<<<<<< HEAD
import Link from 'next/link'
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const result = await loginAction(formData)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <h1 className="text-3xl font-semibold text-sarani-ink">Admin Login</h1>
      <p className="mt-2 text-sm text-slate-500">Sign in to access the CMS dashboard.</p>

      <form action={handleSubmit} className="mt-8 space-y-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf"
            name="email"
            placeholder="admin@sarani.com"
            required
            type="email"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-sarani-leaf focus:outline-none focus:ring-1 focus:ring-sarani-leaf"
            name="password"
            required
            type="password"
          />
        </label>

        <button
          className="w-full rounded-md bg-sarani-leaf px-4 py-2 font-semibold text-white transition-colors hover:bg-sarani-leaf/90 disabled:opacity-60"
          disabled={isPending}
          type="submit"
        >
          {isPending ? 'Signing in...' : 'Sign in'}
        </button>
<<<<<<< HEAD

        <p className="mt-4 text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-semibold text-sarani-leaf hover:underline">
            Sign up
          </Link>
        </p>
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
      </form>
    </main>
  )
}
