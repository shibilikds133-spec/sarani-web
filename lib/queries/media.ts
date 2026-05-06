import { createAdminClient } from '@/lib/supabase/admin'

export async function getMediaLibrary() {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('media')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching media:', error)
    return []
  }

  return data
}
