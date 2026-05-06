import { createAdminClient } from '@/lib/supabase/admin'

export async function getSettings() {
  const supabase = createAdminClient()
  const { data } = await supabase.from('settings').select('*')
  
  const map: Record<string, string> = {}
  data?.forEach((s) => {
    map[s.key] = s.value
  })
  return map
}
