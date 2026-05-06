// One-off script: Apply auth fix migration via Supabase Management API
// Run with: npx tsx scratch/run_auth_migration.ts

import { readFileSync } from 'fs'
import { join } from 'path'

const PROJECT_REF = 'lvfpgvbbdgxqthfiobsz'
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2ZnBndmJiZGd4cXRoZmlvYnN6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzkwNTc2OSwiZXhwIjoyMDkzNDgxNzY5fQ.HOomQjt-tFNUHRv3rB8uj_y7iMpWCv0LDYOJQG8ANCc'

async function main() {
  const sqlPath = join(__dirname, '..', 'supabase', 'migrations', '20260506_fix_auth_roles_and_status.sql')
  const sql = readFileSync(sqlPath, 'utf-8')

  console.log('Running migration via Supabase REST SQL...')

  const response = await fetch(
    `https://${PROJECT_REF}.supabase.co/rest/v1/rpc/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      },
    }
  )

  // The REST API doesn't support raw SQL. Use the pg endpoint instead.
  // Let's run each statement via the SQL endpoint
  const pgResponse = await fetch(
    `https://${PROJECT_REF}.supabase.co/pg`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      },
      body: JSON.stringify({ query: sql }),
    }
  )

  if (!pgResponse.ok) {
    console.log('PG endpoint not available, trying alternative...')
    
    // Alternative: Use supabase-js to run individual operations
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      `https://${PROJECT_REF}.supabase.co`,
      SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } }
    )

    // Check if status column already exists
    const { data: testData, error: testError } = await supabase
      .from('profiles')
      .select('status')
      .limit(1)

    if (testError && testError.message.includes('status')) {
      console.log('⚠️  status column does not exist yet.')
      console.log('')
      console.log('Please run the following SQL in your Supabase Dashboard > SQL Editor:')
      console.log('================================================')
      console.log(sql)
      console.log('================================================')
      return
    }

    console.log('✅ status column already exists (or was just added).')

    // Update existing students
    const { error: updateError, count } = await supabase
      .from('profiles')
      .update({ role: 'student', status: 'approved' })
      .eq('is_student', true)
      .eq('role', 'user')

    if (updateError) {
      console.log('Update error:', updateError.message)
    } else {
      console.log(`✅ Updated ${count ?? 'some'} existing student profiles to role=student, status=approved`)
    }

    // Verify
    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, email, role, status, is_student')
      .limit(10)
    
    console.log('\nProfiles:', JSON.stringify(profiles, null, 2))
  } else {
    const result = await pgResponse.json()
    console.log('Migration result:', result)
  }
}

main().catch(console.error)
