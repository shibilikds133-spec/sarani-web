import { unstable_cache } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

async function _getCategoriesWithCounts() {
  const supabase = createAdminClient()
  
  const { data, error } = await supabase
    .from('categories')
    .select('*, articles:article_categories(count)')
    .order('name')

  if (error) {
    console.error('Error fetching categories:', error)
    return []
  }

  return data.map(cat => ({
    ...cat,
    articleCount: cat.articles?.[0]?.count ?? 0
  }))
}

export const getCategoriesWithCounts = unstable_cache(
  _getCategoriesWithCounts,
  ['public-categories'],
  { revalidate: 300, tags: ['categories'] }
)

export async function getCategory(id: string) {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching category:', error)
    return null
  }

  return data
}
