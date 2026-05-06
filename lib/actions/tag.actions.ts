'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { slugify } from '@/lib/utils/slugify'
import { tagSchema } from '@/lib/validations/tag.schema'
import { ensureAdmin } from '@/lib/utils/auth'

export async function createTag(formData: FormData) {
  const { supabase } = await ensureAdmin()
  const name = formData.get('name') as string

  const parsed = tagSchema.safeParse({
    name,
    slug: slugify(name),
  })

  if (!parsed.success) {
    return { error: parsed.error.flatten() }
  }

  const { error } = await supabase.from('tags').insert(parsed.data)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/tags')
  return { success: true }
}

export async function deleteTag(id: string) {
  const { supabase } = await ensureAdmin()
  const { error } = await supabase.from('tags').delete().eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/tags')
  return { success: true }
}
