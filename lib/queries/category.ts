<<<<<<< HEAD
import { unstable_cache } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

async function _getCategoriesWithCounts() {
=======
import { createAdminClient } from '@/lib/supabase/admin'

export async function getCategoriesWithCounts() {
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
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

<<<<<<< HEAD
export const getCategoriesWithCounts = unstable_cache(
  _getCategoriesWithCounts,
  ['public-categories'],
  { revalidate: 300, tags: ['categories'] }
)

=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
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
