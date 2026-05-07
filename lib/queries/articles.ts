import { unstable_cache } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

async function _getPublishedArticles(limit = 10, offset = 0) {
  const supabase = createAdminClient()

  const { data, error } = await supabase
    .from('articles')
    .select(
      `
      id, title, slug, excerpt, cover_image_url,
      author_name, read_time_minutes, published_at, is_featured,
      issue:issues(id, title, slug, issue_number),
      article_categories(category:categories(id, name, slug, color))
    `,
    )
    .eq('is_published', true)
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1)

  return { data, error }
}

export const getPublishedArticles = unstable_cache(
  _getPublishedArticles,
  ['published-articles'],
  { revalidate: 60, tags: ['articles'] },
)

export async function getArticlesByIssueId(issueId: string) {
  const supabase = await createClient()

  return supabase
    .from('articles')
    .select('id, title, slug, excerpt, cover_image_url, author_name, read_time_minutes, published_at')
    .eq('issue_id', issueId)
    .eq('is_published', true)
    .order('published_at', { ascending: false })
}

async function _getArticleBySlug(slug: string) {
  const supabase = createAdminClient()

  return await supabase
=======
export async function getArticleBySlug(slug: string) {
  const supabase = await createClient()

  return supabase
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
    .from('articles')
    .select(
      `
      *,
      issue:issues(id, title, slug, issue_number),
      article_categories(category:categories(*)),
      article_tags(tag:tags(*))
    `,
    )
    .eq('slug', slug)
    .eq('is_published', true)
    .single()
}

<<<<<<< HEAD
export const getArticleBySlug = unstable_cache(
  _getArticleBySlug,
  ['article-by-slug'],
  { revalidate: 60, tags: ['articles'] },
)

=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
export async function getRelatedArticles(articleId: string, issueId: string) {
  const supabase = await createClient()

  return supabase
    .from('articles')
    .select('id, title, slug, excerpt, cover_image_url, author_name, read_time_minutes')
    .eq('is_published', true)
    .eq('issue_id', issueId)
    .neq('id', articleId)
    .limit(3)
}

export async function searchArticles(query: string) {
  const supabase = await createClient()

  return supabase
    .from('articles')
    .select(
      `
      id, title, slug, excerpt, cover_image_url,
      author_name, read_time_minutes, published_at,
      issue:issues(id, title, slug, issue_number),
      article_categories(category:categories(id, name, slug, color))
    `,
    )
    .eq('is_published', true)
    .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,author_name.ilike.%${query}%`)
    .order('published_at', { ascending: false })
    .limit(20)
}

export async function getAdminArticles() {
  const supabase = createAdminClient()
  return supabase
    .from('articles')
    .select(
      `
      id, issue_id, title, slug, excerpt, cover_image_url,
      author_name, is_published, is_featured, read_time_minutes,
      published_at, created_at, updated_at,
      issue:issues(id, title, issue_number)
    `,
    )
    .order('created_at', { ascending: false })
}

export async function getAdminArticleById(id: string) {
  const supabase = createAdminClient()
  return supabase
    .from('articles')
    .select(
      `
      id, issue_id, title, slug, excerpt, content, cover_image_url,
      author_name, author_image_url, is_published, is_featured,
      read_time_minutes, published_at, created_at, updated_at
    `,
    )
    .eq('id', id)
    .single()
}

export async function getArticlesByCategorySlug(categorySlug: string) {
  const supabase = await createClient()

  // First get the category ID
  const { data: category } = await supabase
    .from('categories')
    .select('id, name, description')
    .eq('slug', categorySlug)
    .single()

  if (!category) return { category: null, articles: [] }

  const { data: articles } = await supabase
    .from('articles')
    .select(
      `
      id, title, slug, excerpt, cover_image_url,
      author_name, read_time_minutes, published_at,
      article_categories!inner(category_id)
    `,
    )
    .eq('is_published', true)
    .eq('article_categories.category_id', category.id)
    .order('published_at', { ascending: false })

  return { category, articles: articles || [] }
}
<<<<<<< HEAD

=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
