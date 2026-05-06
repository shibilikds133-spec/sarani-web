'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { slugify } from '@/lib/utils/slugify'
import { ensureAdmin } from '@/lib/utils/auth'

const MOCK_CATEGORIES = [
  { name: 'Culture', color: '#8B5CF6', description: 'Arts, traditions, and lifestyle.' },
  { name: 'Technology', color: '#3B82F6', description: 'Latest in digital and innovation.' },
  { name: 'Environment', color: '#10B981', description: 'Nature, sustainability, and ecology.' },
  { name: 'Society', color: '#F59E0B', description: 'People, politics, and social issues.' },
]

const MOCK_ARTICLES = [
  {
    title: 'The Future of Sustainable Urban Living',
    excerpt: 'How cities are evolving to meet the challenges of climate change through green architecture.',
    author_name: 'Elena Vance',
    read_time_minutes: 8,
    is_published: true,
  },
  {
    title: 'Digital Sovereignty in the 21st Century',
    excerpt: 'Exploring the importance of data privacy and the rise of decentralized web technologies.',
    author_name: 'Marcus Holloway',
    read_time_minutes: 12,
    is_published: true,
  },
  {
    title: 'Vanishing Traditions: The Last Artisans of Sahi',
    excerpt: 'A deep dive into the historical crafts that are slowly being forgotten in the modern era.',
    author_name: 'Dr. Sarah Ishmael',
    read_time_minutes: 15,
    is_published: true,
  },
  {
    title: 'The Psychology of Social Media Engagement',
    excerpt: 'Understanding why we click, like, and share content in an increasingly connected world.',
    author_name: 'Gordon Freeman',
    read_time_minutes: 6,
    is_published: false,
  },
]

export async function seedMockData() {
  const { supabase } = await ensureAdmin()

  try {
    // 1. Seed Categories
    const { data: categories, error: catError } = await supabase
      .from('categories')
      .upsert(
        MOCK_CATEGORIES.map((c) => ({
          ...c,
          slug: slugify(c.name),
        })),
        { onConflict: 'name' }
      )
      .select()

    if (catError) throw catError

    // 2. Seed an Issue
    const { data: issue, error: issueError } = await supabase
      .from('issues')
      .upsert(
        {
          title: 'Special Mock Edition',
          slug: 'special-mock-edition',
          description: 'A collection of mock articles for system testing.',
          issue_number: 999,
          is_published: true,
          published_at: new Date().toISOString(),
        },
        { onConflict: 'slug' }
      )
      .select()
      .single()

    if (issueError) throw issueError

    // 3. Seed Articles
    const mockContent = {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'This is a mock article content generated automatically for testing purposes. It contains multiple paragraphs and simulated data to ensure the layout and rendering work as expected.',
            },
          ],
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'The Sarani Online Portal aims to provide a platform for high-quality journalism and storytelling. This mock entry helps verify that the article components are functioning correctly across the application.',
            },
          ],
        },
      ],
    }

    const { error: artError } = await supabase.from('articles').upsert(
      MOCK_ARTICLES.map((a, i) => ({
        ...a,
        slug: slugify(a.title),
        issue_id: issue.id,
        content: mockContent,
        published_at: a.is_published ? new Date().toISOString() : null,
      })),
      { onConflict: 'slug' }
    )

    if (artError) throw artError

    // 4. Link Articles to Categories (Randomly)
    if (categories && categories.length > 0) {
      const { data: articles } = await supabase.from('articles').select('id').eq('issue_id', issue.id)
      
      if (articles) {
        const articleCategories = articles.map((art) => ({
          article_id: art.id,
          category_id: categories[Math.floor(Math.random() * categories.length)].id,
        }))

        await supabase.from('article_categories').upsert(articleCategories, { onConflict: 'article_id,category_id' })
      }
    }

    revalidatePath('/admin')
    revalidatePath('/admin/articles')
    revalidatePath('/admin/categories')
    revalidatePath('/admin/issues')
    revalidatePath('/')

    return { success: true }
  } catch (error: any) {
    console.error('Seeding error:', error)
    return { error: error.message || 'Failed to seed mock data' }
  }
}
