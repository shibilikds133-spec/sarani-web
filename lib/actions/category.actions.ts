'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/admin'
import { slugify } from '@/lib/utils/slugify'
import { categorySchema } from '@/lib/validations/category.schema'
import { ensureAdmin } from '@/lib/utils/auth'

export async function createCategory(formData: FormData) {
  const { supabase } = await ensureAdmin()
  
  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const color = formData.get('color') as string

  const parsed = categorySchema.safeParse({
    name,
    slug: slugify(name),
    description,
    color,
  })

  if (!parsed.success) {
    return { error: parsed.error.flatten() }
  }

  const { error } = await supabase.from('categories').insert(parsed.data)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/categories')
  redirect('/admin/categories')
}

export async function updateCategory(id: string, formData: FormData) {
  const { supabase } = await ensureAdmin()
  
  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const color = formData.get('color') as string

  const parsed = categorySchema.safeParse({
    name,
    slug: slugify(name),
    description,
    color,
  })

  if (!parsed.success) {
    return { error: parsed.error.flatten() }
  }

  const { error } = await supabase
    .from('categories')
    .update(parsed.data)
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/categories')
  redirect('/admin/categories')
}

export async function deleteCategory(id: string) {
  const { supabase } = await ensureAdmin()
  const { error } = await supabase.from('categories').delete().eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/categories')
  return { success: true }
}
