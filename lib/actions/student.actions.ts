'use server'

import { createAdminClient } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { ensureAdmin } from '@/lib/utils/auth'

function generateEmail(roll: string) {
  return `${roll.toLowerCase().replace(/\s+/g, '')}@sarani.local`
}

// Generates a password that satisfies strong password rules:
// uppercase + lowercase + number + special character, min 12 chars.
function generatePassword(roll: string) {
  const clean = roll.replace(/\s+/g, '').toUpperCase()
  return `Sarani@${clean}#26`  // e.g. Sarani@S101#26  (14 chars, mixed case, number, special)
}

export async function createStudentAccount(formData: FormData) {
  const { supabase } = await ensureAdmin()

  const full_name = String(formData.get('full_name') || '').trim()
  const school_name = String(formData.get('school_name') || '').trim()
  const class_name = String(formData.get('class_name') || '').trim()
  const roll_number = String(formData.get('roll_number') || '').trim()

  if (!full_name || !roll_number) {
    return { error: 'Full name and roll number are required.' }
  }

  const email = generateEmail(roll_number)
  const password = generatePassword(roll_number)

  // Create Supabase Auth user
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name },
  })

  if (authError) {
    return { error: authError.message }
  }

  const userId = authData.user.id

  // Upsert profile row
  const { error: profileError } = await supabase.from('profiles').upsert({
    id: userId,
    email,
    full_name,
    school_name,
    class_name,
    roll_number,
    is_student: true,
    role: 'student',
    status: 'approved',
  })

  if (profileError) {
    // Cleanup auth user if profile insert fails
    await supabase.auth.admin.deleteUser(userId)
    return { error: profileError.message }
  }

  revalidatePath('/admin/students')
  return { success: true, email, password, userId }
}

export async function updateStudentProfile(id: string, formData: FormData) {
  const { supabase } = await ensureAdmin()

  const { error } = await supabase.from('profiles').update({
    full_name: String(formData.get('full_name') || '').trim(),
    school_name: String(formData.get('school_name') || '').trim(),
    class_name: String(formData.get('class_name') || '').trim(),
    roll_number: String(formData.get('roll_number') || '').trim(),
  }).eq('id', id)

  if (error) return { error: error.message }

  revalidatePath('/admin/students')
  revalidatePath(`/admin/students/${id}`)
  redirect('/admin/students')
}

export async function resetStudentPassword(id: string) {
  const { supabase } = await ensureAdmin()

  // Fetch roll number to generate new password
  const { data: profile } = await supabase
    .from('profiles')
    .select('roll_number')
    .eq('id', id)
    .single()

  const roll = profile?.roll_number || id.slice(0, 6)
  const newPassword = generatePassword(roll)

  const { error } = await supabase.auth.admin.updateUserById(id, { password: newPassword })

  if (error) return { error: error.message }
  return { success: true, password: newPassword }
}

export async function deleteStudentAccount(id: string) {
  const { supabase } = await ensureAdmin()

  // Deleting from auth cascades to profiles via FK
  const { error } = await supabase.auth.admin.deleteUser(id)
  if (error) return { error: error.message }

  revalidatePath('/admin/students')
  return { success: true }
}
<<<<<<< HEAD

export async function approveStudentAction(id: string) {
  const { supabase } = await ensureAdmin()

  // Force confirm the email in Auth using the admin client
  const { error: authError } = await supabase.auth.admin.updateUserById(id, {
    email_confirm: true
  })

  if (authError) console.error('Auth confirm error:', authError.message)

  const { error } = await supabase
    .from('profiles')
    .update({ status: 'approved' })
    .eq('id', id)

  if (error) return { error: error.message }

  revalidatePath('/admin/students')
  return { success: true }
}
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
