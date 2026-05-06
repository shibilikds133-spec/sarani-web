// One-off script: Create admin user in Supabase
// Run with: npx tsx scratch/create_admin.ts

import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://lvfpgvbbdgxqthfiobsz.supabase.co'
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2ZnBndmJiZGd4cXRoZmlvYnN6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzkwNTc2OSwiZXhwIjoyMDkzNDgxNzY5fQ.HOomQjt-tFNUHRv3rB8uj_y7iMpWCv0LDYOJQG8ANCc'

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
})

async function main() {
  const email = 'shibilikds938@gmail.com'
  const password = 'm1o2n3y4'

  // 1. Create auth user
  console.log('Creating auth user...')
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: 'Admin' },
  })

  if (authError) {
    // User might already exist
    if (authError.message.includes('already been registered') || authError.message.includes('already exists')) {
      console.log('User already exists, updating profile role...')
      // Find existing user
      const { data: users } = await supabase.auth.admin.listUsers()
      const existing = users?.users?.find((u) => u.email === email)
      if (existing) {
        const { error: profileError } = await supabase.from('profiles').upsert({
          id: existing.id,
          email,
          full_name: 'Admin',
          role: 'admin',
        })
        if (profileError) {
          console.error('Profile upsert error:', profileError.message)
        } else {
          console.log('✅ Admin role set for existing user:', email)
        }
      }
      return
    }
    console.error('Auth error:', authError.message)
    return
  }

  const userId = authData.user.id
  console.log('Auth user created:', userId)

  // 2. Upsert profile with admin role
  const { error: profileError } = await supabase.from('profiles').upsert({
    id: userId,
    email,
    full_name: 'Admin',
    role: 'admin',
  })

  if (profileError) {
    console.error('Profile error:', profileError.message)
    return
  }

  console.log('✅ Admin account created successfully!')
  console.log('   Email:', email)
  console.log('   Password:', password)
  console.log('   Login at: http://localhost:3000/login')
}

main()
