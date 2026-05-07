import Link from 'next/link'
import { getAdminStudents } from '@/lib/queries/students'
import { Users, Plus } from 'lucide-react'
<<<<<<< HEAD
import ApproveStudentButton from '@/components/admin/ApproveStudentButton'
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

export default async function AdminStudentsPage() {
  const { data: students } = await getAdminStudents()

  return (
    <main className="py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Student Management</p>
          <h1 className="mt-2 text-3xl font-semibold text-sarani-ink flex items-center gap-3">
            <Users size={32} />
            Students
          </h1>
        </div>
        <Link
          href="/admin/students/new"
          className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors"
        >
          <Plus size={16} />
          New Student
        </Link>
      </div>

      {students && students.length > 0 ? (
        <div className="rounded-md border border-slate-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">School</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Class</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Roll</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Email (Login)</th>
<<<<<<< HEAD
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Status</th>
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900">{student.full_name || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{student.school_name || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{student.class_name || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{student.roll_number || '—'}</td>
                  <td className="px-4 py-3 text-slate-400 font-mono text-xs">{student.email}</td>
<<<<<<< HEAD
                  <td className="px-4 py-3">
                    {student.status === 'approved' ? (
                      <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-green-700 border border-green-200">
                        Approved
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 border border-amber-200">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-3">
                      {student.status === 'pending' && <ApproveStudentButton id={student.id} />}
                      <Link
                        href={`/admin/students/${student.id}`}
                        className="text-xs font-semibold text-slate-400 hover:text-sarani-leaf hover:underline"
                      >
                        Edit
                      </Link>
                    </div>
=======
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/students/${student.id}`}
                      className="text-xs font-semibold text-sarani-leaf hover:underline"
                    >
                      Edit
                    </Link>
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 py-20 text-center">
          <Users size={40} className="mx-auto mb-4 text-slate-300" />
          <p className="text-slate-500 font-medium">No students yet.</p>
          <Link href="/admin/students/new" className="mt-4 inline-block text-sm text-sarani-leaf hover:underline font-semibold">
            Create the first student →
          </Link>
        </div>
      )}
    </main>
  )
}
