import { createClient } from '@/lib/supabase/server'

export async function getCategories() {
  const supabase = await createClient()
  return supabase.from('categories').select('*').order('name')
}
