import { createAdminClient } from '@/lib/supabase/admin'

export async function getAdminDashboard() {
  const supabase = createAdminClient()

  const [
    issues,
    publishedIssues,
    articles,
    publishedArticles,
    categories,
    media,
    recentArticles,
    recentIssues,
  ] = await Promise.all([
    supabase.from('issues').select('id', { count: 'exact', head: true }),
    supabase.from('issues').select('id', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('articles').select('id', { count: 'exact', head: true }),
    supabase.from('articles').select('id', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('categories').select('id', { count: 'exact', head: true }),
    supabase.from('media').select('id', { count: 'exact', head: true }),
    supabase
      .from('articles')
      .select('id, title, slug, is_published, updated_at, issue:issues(title, issue_number)')
      .order('updated_at', { ascending: false })
      .limit(5),
    supabase
      .from('issues')
      .select('id, title, slug, issue_number, is_published, updated_at')
      .order('updated_at', { ascending: false })
      .limit(5),
  ])

  return {
    counts: {
      issues: issues.count ?? 0,
      publishedIssues: publishedIssues.count ?? 0,
      articles: articles.count ?? 0,
      publishedArticles: publishedArticles.count ?? 0,
      categories: categories.count ?? 0,
      media: media.count ?? 0,
    },
    recentArticles: recentArticles.data ?? [],
    recentIssues: recentIssues.data ?? [],
  }
}
