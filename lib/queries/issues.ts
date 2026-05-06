import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function getPublishedIssues() {
  const supabase = await createClient()

  return supabase
    .from('issues')
    .select('id, title, slug, description, cover_image_url, issue_number, published_at')
    .eq('is_published', true)
    .order('published_at', { ascending: false })
}

export async function getIssueBySlug(slug: string) {
  const supabase = await createClient()

  return supabase
    .from('issues')
    .select('id, title, slug, description, cover_image_url, issue_number, published_at')
    .eq('slug', slug)
    .eq('is_published', true)
    .single()
}

export async function getAdminIssues() {
  const supabase = createAdminClient()
  return supabase
    .from('issues')
    .select('id, title, slug, description, cover_image_url, issue_number, is_published, published_at, created_at, updated_at')
    .order('created_at', { ascending: false })
}

export async function getAdminIssueById(id: string) {
  const supabase = createAdminClient()
  return supabase
    .from('issues')
    .select('id, title, slug, description, cover_image_url, issue_number, is_published, published_at, created_at, updated_at')
    .eq('id', id)
    .single()
}

export async function searchIssues(query: string) {
  const supabase = await createClient()

  return supabase
    .from('issues')
    .select('id, title, slug, description, cover_image_url, issue_number, published_at')
    .eq('is_published', true)
    .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
    .order('published_at', { ascending: false })
    .limit(10)
}
