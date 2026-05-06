'use server'

import { createAdminClient } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { ensureAdmin } from '@/lib/utils/auth'

export async function upsertArticleScore(articleId: string, formData: FormData) {
  const { supabase } = await ensureAdmin()

  const quality_score    = parseInt(String(formData.get('quality_score') || '0'), 10)
  const creativity_score = parseInt(String(formData.get('creativity_score') || '0'), 10)
  const language_score   = parseInt(String(formData.get('language_score') || '0'), 10)
  const notes            = String(formData.get('notes') || '')

  // Auto-calculate final_score if not manually provided
  const manualFinal = formData.get('final_score')
  const final_score = manualFinal
    ? parseInt(String(manualFinal), 10)
    : Math.round((quality_score + creativity_score + language_score) / 3)

  const { error } = await supabase.from('article_scores').upsert({
    article_id: articleId,
    quality_score,
    creativity_score,
    language_score,
    final_score,
    notes,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'article_id' })

  if (error) return { error: error.message }

  revalidatePath(`/admin/articles/${articleId}`)
  revalidatePath('/leaderboard')
  return { success: true }
}
