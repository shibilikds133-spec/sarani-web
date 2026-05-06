import { getStudentByProfileId } from '@/lib/queries/students'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, User } from 'lucide-react'
import StudentEditForm from '@/components/admin/StudentEditForm'

export default async function EditStudentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { profile } = await getStudentByProfileId(id)

  if (!profile) {
    redirect('/admin/students')
  }

  return (
    <main className="py-8 max-w-2xl">
      <div className="mb-8">
        <Link
          href="/admin/students"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sarani-leaf hover:underline mb-4"
        >
          <ArrowLeft size={16} />
          Back to Students
        </Link>
        <h1 className="text-3xl font-semibold text-sarani-ink flex items-center gap-3">
          <User size={32} />
          Edit Student Profile
        </h1>
      </div>

      <StudentEditForm id={id} profile={profile} />
    </main>
  )
}
