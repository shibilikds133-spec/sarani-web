import { createAdminClient } from '@/lib/supabase/admin'

export async function getAdminStudents() {
  const supabase = createAdminClient()
  return supabase
    .from('profiles')
    .select('id, full_name, email, school_name, class_name, roll_number, status, created_at')
    .eq('is_student', true)
    .order('full_name')
}

export async function getStudentByProfileId(id: string) {
  const supabase = createAdminClient()

  const [profileResult, articlesResult] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, full_name, email, school_name, class_name, roll_number')
      .eq('id', id)
      .single(),
    supabase
      .from('articles')
      .select(`
        id, title, slug, published_at, is_published,
        article_scores(final_score)
      `)
      .eq('author_id', id)
      .eq('is_published', true)
      .order('published_at', { ascending: false }),
  ])

  return {
    profile: profileResult.data,
    articles: articlesResult.data || [],
  }
}

export async function getStudentsForDropdown() {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from('profiles')
    .select('id, full_name, school_name, class_name, roll_number')
    .eq('is_student', true)
    .order('full_name')
  return data || []
}
