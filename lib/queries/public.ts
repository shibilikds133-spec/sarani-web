<<<<<<< HEAD
import { unstable_cache } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

async function _getPublicStats() {
  const supabase = createAdminClient()
=======
import { createClient } from '@/lib/supabase/server'

export async function getPublicStats() {
  const supabase = await createClient()
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

  const [
    issues,
    articles,
  ] = await Promise.all([
    supabase.from('issues').select('id', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('articles').select('id', { count: 'exact', head: true }).eq('is_published', true),
  ])

  return {
    publishedIssues: issues.count ?? 0,
    publishedArticles: articles.count ?? 0,
  }
}

<<<<<<< HEAD
export const getPublicStats = unstable_cache(
  _getPublicStats,
  ['public-stats'],
  { revalidate: 120, tags: ['issues', 'articles'] },
)

async function _getAuthors() {
  const supabase = createAdminClient()
=======
export async function getAuthors() {
  const supabase = await createClient()
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  const { data } = await supabase
    .from('articles')
    .select('author_name, author_image_url')
    .eq('is_published', true)

  if (!data) return []

  const authorsMap = new Map<string, string | null>()
  data.forEach((article) => {
    const name = article.author_name || 'Admin'
    if (!authorsMap.has(name)) {
      authorsMap.set(name, article.author_image_url)
    } else if (!authorsMap.get(name) && article.author_image_url) {
      authorsMap.set(name, article.author_image_url)
    }
  })

  return Array.from(authorsMap.entries())
    .map(([name, imageUrl]) => ({
      name,
      imageUrl
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'ml'))
}
<<<<<<< HEAD

export const getAuthors = unstable_cache(
  _getAuthors,
  ['public-authors'],
  { revalidate: 120, tags: ['articles'] },
)
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
