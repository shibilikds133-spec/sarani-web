import { unstable_cache } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

async function _getSettings() {
  const supabase = createAdminClient()
  const { data } = await supabase.from('settings').select('*')
  
  const map: Record<string, string> = {}
  data?.forEach((s) => {
    map[s.key] = s.value
  })
  return map
}

export const getSettings = unstable_cache(
  _getSettings,
  ['site-settings'],
  { revalidate: 300, tags: ['settings'] },
)
