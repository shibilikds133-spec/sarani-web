'use server'

import { revalidateTag } from 'next/cache'
import { z } from 'zod'
import { createAdminClient } from '@/lib/supabase/admin'
import { ensureAdmin } from '@/lib/utils/auth'

const DEVICE_KEYS = {
  desktop: 'hero_prompt_desktop',
  tablet: 'hero_prompt_tablet',
  mobile: 'hero_prompt_mobile',
} as const

const saveSchema = z.object({
  device: z.enum(['desktop', 'tablet', 'mobile']),
  value: z
    .string()
    .min(1, 'Prompt cannot be empty')
    .max(4000, 'Prompt must be under 4000 characters')
    .transform((s) => s.trim()),
})

export async function saveHeroPrompts(input: { device: string; value: string }) {
  await ensureAdmin()

  const parsed = saveSchema.safeParse(input)
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? 'Validation failed' }
  }

  const { device, value } = parsed.data
  const settingKey = DEVICE_KEYS[device]

  const supabase = createAdminClient()
  const { error } = await supabase
    .from('settings')
    .upsert({ key: settingKey, value }, { onConflict: 'key' })

  if (error) {
    return { error: error.message }
  }

  revalidateTag('settings')
  return { success: true }
}
