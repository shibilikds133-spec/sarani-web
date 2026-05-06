import { createAdminClient } from '@/lib/supabase/admin'

export async function getArticleScore(articleId: string) {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from('article_scores')
    .select('*')
    .eq('article_id', articleId)
    .single()
  return data
}

export async function getLeaderboard() {
  const supabase = createAdminClient()

  // Fetch all published scored articles with their scores and author profile
  const { data, error } = await supabase
    .from('article_scores')
    .select(`
      final_score,
      article:articles(
        id,
        title,
        slug,
        author_name,
        school_name,
        student_class,
        is_published,
        issue_id,
        author:profiles(id, full_name, school_name, class_name)
      )
    `)
    .not('final_score', 'is', null)

  if (error || !data) return []

  // Filter to published articles only
  const scored = data.filter(
    (row) => row.article && (row.article as any).is_published
  )

  // Group by author identity
  type AuthorKey = string
  type AuthorStats = {
    key: AuthorKey
    display_name: string
    school: string
    class_name: string
    total_points: number
    article_count: number
    scores: number[]
  }

  const map = new Map<AuthorKey, AuthorStats>()

  for (const row of scored) {
    const article = row.article as any
    const profile = article?.author
    // Use profile.id if linked, otherwise fall back to author_name string
    const key: AuthorKey = profile?.id || article?.author_name || 'unknown'
    const display_name = profile?.full_name || article?.author_name || 'Unknown'
    const school = profile?.school_name || article?.school_name || ''
    const class_name = profile?.class_name || article?.student_class || ''

    const existing = map.get(key)
    if (existing) {
      existing.total_points += row.final_score ?? 0
      existing.article_count += 1
      existing.scores.push(row.final_score ?? 0)
    } else {
      map.set(key, {
        key,
        display_name,
        school,
        class_name,
        total_points: row.final_score ?? 0,
        article_count: 1,
        scores: [row.final_score ?? 0],
      })
    }
  }

  // Sort by total_points desc and add rank
  return Array.from(map.values())
    .sort((a, b) => b.total_points - a.total_points)
    .map((author, index) => ({
      rank: index + 1,
      ...author,
      avg_score: author.scores.length
        ? Math.round((author.scores.reduce((s, v) => s + v, 0) / author.scores.length) * 10) / 10
        : 0,
    }))
}
