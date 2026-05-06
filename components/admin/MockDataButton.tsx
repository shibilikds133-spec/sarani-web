'use client'

import { useState, useTransition } from 'react'
import { Database, Loader2 } from 'lucide-react'
import { seedMockData } from '@/lib/actions/mock.actions'

export function MockDataButton() {
  const [isPending, startTransition] = useTransition()
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const handleSeed = () => {
    setStatus(null)
    startTransition(async () => {
      const result = await seedMockData()
      if (result.error) {
        setStatus({ type: 'error', message: result.error })
      } else {
        setStatus({ type: 'success', message: 'Mock data seeded successfully!' })
        // Clear success message after 3 seconds
        setTimeout(() => setStatus(null), 3000)
      }
    })
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={handleSeed}
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-md bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700 disabled:opacity-50"
      >
        {isPending ? <Loader2 size={18} className="animate-spin" /> : <Database size={18} />}
        {isPending ? 'Seeding...' : 'Seed Mock Data'}
      </button>
      
      {status && (
        <p className={`text-xs font-medium ${status.type === 'error' ? 'text-red-500' : 'text-green-600'}`}>
          {status.message}
        </p>
      )}
    </div>
  )
}
