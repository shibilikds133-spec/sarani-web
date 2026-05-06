'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/admin'
import { slugify } from '@/lib/utils/slugify'
import { issueSchema } from '@/lib/validations/issue.schema'
import { ensureAdmin } from '@/lib/utils/auth'

function normalizeIssueForm(formData: FormData) {
  return {
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    issue_number: formData.get('issue_number'),
    cover_image_url: formData.get('cover_image_url') || undefined,
  }
}

export async function createIssue(formData: FormData) {
  const { supabase } = await ensureAdmin()
  const parsed = issueSchema.safeParse(normalizeIssueForm(formData))

  if (!parsed.success) {
    return { error: parsed.error.flatten() }
  }

  const slug = slugify(parsed.data.title)
  const { error } = await supabase.from('issues').insert({
    ...parsed.data,
    slug,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/issues')
  revalidatePath('/issues')

  redirect('/admin/issues')
}

export async function updateIssue(id: string, formData: FormData) {
  const { supabase } = await ensureAdmin()
  const parsed = issueSchema.safeParse(normalizeIssueForm(formData))

  if (!parsed.success) {
    return { error: parsed.error.flatten() }
  }

  const { error } = await supabase
    .from('issues')
    .update({
      ...parsed.data,
      slug: slugify(parsed.data.title),
    })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/issues')
  revalidatePath(`/admin/issues/${id}`)
  revalidatePath('/issues')

  redirect('/admin/issues')
}

export async function toggleIssuePublish(id: string, currentState: boolean) {
  const { supabase } = await ensureAdmin()

  const { error } = await supabase
    .from('issues')
    .update({
      is_published: !currentState,
      published_at: !currentState ? new Date().toISOString() : null,
    })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/issues')
  revalidatePath('/issues')

  return { success: true }
}

export async function deleteIssue(id: string) {
  const { supabase } = await ensureAdmin()
  const { error } = await supabase.from('issues').delete().eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/issues')
  revalidatePath('/issues')

  return { success: true }
}
