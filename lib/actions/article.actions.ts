'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/admin'
import { getReadTimeMinutes } from '@/lib/utils/readtime'
import { slugify } from '@/lib/utils/slugify'
import { extractTipTapText, parseTipTapContent } from '@/lib/utils/tiptap'
import { articleSchema } from '@/lib/validations/article.schema'
import { ensureAdmin } from '@/lib/utils/auth'

function normalizeArticleForm(formData: FormData) {
  const content = parseTipTapContent(formData.get('content_json'))
  const text = extractTipTapText(content)
  const requestedReadTime = formData.get('read_time_minutes')

  return {
    title: formData.get('title'),
    excerpt: formData.get('excerpt') || undefined,
    author_name: formData.get('author_name'),
    author_id: formData.get('author_id') || undefined,
    school_name: formData.get('school_name') || undefined,
    student_class: formData.get('student_class') || undefined,
    issue_id: formData.get('issue_id') || '',
    cover_image_url: formData.get('cover_image_url') || undefined,
    read_time_minutes: requestedReadTime || getReadTimeMinutes(text),
    is_featured: formData.get('is_featured') === 'on',
    content,
  }
}

export async function createArticle(formData: FormData) {
  const { supabase } = await ensureAdmin()
  const parsed = articleSchema.safeParse(normalizeArticleForm(formData))

  if (!parsed.success) {
    return { error: parsed.error.flatten() }
  }

  const { issue_id, ...data } = parsed.data
  const { error } = await supabase.from('articles').insert({
    ...data,
    issue_id: issue_id || null,
    slug: slugify(parsed.data.title),
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/articles')
  revalidatePath('/articles')

  redirect('/admin/articles')
}

export async function updateArticle(id: string, formData: FormData) {
  const { supabase } = await ensureAdmin()
  const parsed = articleSchema.safeParse(normalizeArticleForm(formData))

  if (!parsed.success) {
    return { error: parsed.error.flatten() }
  }

  const { issue_id, ...data } = parsed.data
  const { error } = await supabase
    .from('articles')
    .update({
      ...data,
      issue_id: issue_id || null,
      slug: slugify(parsed.data.title),
    })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/articles')
  revalidatePath(`/admin/articles/${id}`)
  revalidatePath('/articles')

  redirect('/admin/articles')
}

export async function toggleArticlePublish(id: string, currentState: boolean) {
  const { supabase } = await ensureAdmin()

  const { error } = await supabase
    .from('articles')
    .update({
      is_published: !currentState,
      published_at: !currentState ? new Date().toISOString() : null,
    })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/articles')
  revalidatePath('/articles')

  return { success: true }
}

export async function deleteArticle(id: string) {
  const { supabase } = await ensureAdmin()
  const { error } = await supabase.from('articles').delete().eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/articles')
  revalidatePath('/articles')

  return { success: true }
}
