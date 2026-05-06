import { createAdminClient } from '@/lib/supabase/admin'

export async function getCategoriesWithCounts() {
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
