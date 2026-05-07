<<<<<<< HEAD
import { unstable_cache } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

async function _getSettings() {
=======
import { createAdminClient } from '@/lib/supabase/admin'

export async function getSettings() {
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  const supabase = createAdminClient()
  const { data } = await supabase.from('settings').select('*')

  const map: Record<string, string> = {}
  data?.forEach((s) => {
    map[s.key] = s.value
  })
  return map
}
<<<<<<< HEAD

export const getSettings = unstable_cache(
  _getSettings,
  ['site-settings'],
  { revalidate: 300, tags: ['settings'] },
)
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
