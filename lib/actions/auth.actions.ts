'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function loginAction(formData: FormData) {
  const supabase = await createClient()

  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '').trim()

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { error: error.message }
  }

  // Check role to decide redirect
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Login failed. Please try again.' }
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, status')
    .eq('id', user.id)
    .single()

  revalidatePath('/', 'layout')

  if (profile?.role === 'admin') {
    redirect('/admin')
  } else if (profile?.role === 'student') {
    if (profile.status !== 'approved') {
      return { error: 'Your account is pending approval. Please contact the admin.' }
    }
    redirect('/student')
  } else {
    redirect('/')
  }
}

<<<<<<< HEAD
export async function signupAction(formData: FormData) {
  const supabase = await createClient()
  const adminClient = createAdminClient()

  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '').trim()
  const full_name = String(formData.get('full_name') || '').trim()
  const roll_number = String(formData.get('roll_number') || '').trim()
  const school_name = String(formData.get('school_name') || '').trim()
  const class_name = String(formData.get('class_name') || '').trim()

  if (!email || !password || !full_name || !roll_number) {
    return { error: 'Email, password, name, and roll number are required.' }
  }

  // Use admin client to create user so we can auto-confirm email
  const { data: authData, error: authError } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name },
  })

  if (authError) return { error: authError.message }
  if (!authData.user) return { error: 'Signup failed.' }

  // Create profile with pending status
  const { error: profileError } = await adminClient.from('profiles').upsert({
    id: authData.user.id,
    email,
    full_name,
    roll_number,
    school_name,
    class_name,
    is_student: true,
    role: 'student',
    status: 'pending',
  })

  if (profileError) {
    // Attempt to cleanup auth user if profile fails
    await adminClient.auth.admin.deleteUser(authData.user.id)
    return { error: profileError.message }
  }

  return { success: true }
}

=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
export async function logoutAction() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}
