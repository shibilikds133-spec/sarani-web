'use client'

import { approveStudentAction } from '@/lib/actions/student.actions'
import { useState, useTransition } from 'react'
import { CheckCircle } from 'lucide-react'

export default function ApproveStudentButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  async function handleApprove() {
    if (!confirm('Are you sure you want to approve this student?')) return
    
    setError(null)
    startTransition(async () => {
      const result = await approveStudentAction(id)
      if (result?.error) {
        setError(result.error)
        alert(result.error)
      }
    })
  }

  return (
    <button
      onClick={handleApprove}
      disabled={isPending}
      className="inline-flex items-center gap-1 text-xs font-bold text-sarani-leaf hover:text-sarani-leaf/80 disabled:opacity-50"
      title="Approve student"
    >
      <CheckCircle size={14} />
      {isPending ? '...' : 'Approve'}
    </button>
  )
}
