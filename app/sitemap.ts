import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
<<<<<<< HEAD
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani-web-master.vercel.app'
=======
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani.in'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  const supabase = await createClient()

  // Fetch dynamic slugs and updated dates
  const [
    { data: articles },
    { data: issues },
    { data: categories }
  ] = await Promise.all([
    supabase.from('articles').select('slug, updated_at').eq('is_published', true),
    supabase.from('issues').select('slug, updated_at').eq('is_published', true),
    supabase.from('categories').select('slug')
  ])

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/articles',
    '/issues',
    '/search',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1 : 0.8,
  }))

  // Article routes
  const articleRoutes: MetadataRoute.Sitemap = (articles || []).map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: article.updated_at ? new Date(article.updated_at) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  // Issue routes
  const issueRoutes: MetadataRoute.Sitemap = (issues || []).map((issue) => ({
    url: `${baseUrl}/issues/${issue.slug}`,
    lastModified: issue.updated_at ? new Date(issue.updated_at) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  // Category routes
  const categoryRoutes: MetadataRoute.Sitemap = (categories || []).map((category) => ({
    url: `${baseUrl}/categories/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...issueRoutes, ...categoryRoutes, ...articleRoutes]
}
