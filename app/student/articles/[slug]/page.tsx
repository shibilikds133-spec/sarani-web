import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleContent } from '@/components/public/ArticleContent'
import { getArticleBySlug } from '@/lib/queries/articles'
import { formatDate } from '@/lib/utils/formatDate'
import { getSettings } from '@/lib/queries/settings'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { data: article } = await getArticleBySlug(slug)

  if (!article) {
    return { title: 'ലേഖനം കണ്ടെത്താനായില്ല' }
  }

  const title = `${article.title} | സരണി`
  const description = article.excerpt || 'സരണി മലയാളം ഡിജിറ്റൽ മാഗസിൻ ലേഖനം.'
  
<<<<<<< HEAD
  const ogUrl = new URL('/api/og', process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani-web-master.vercel.app')
=======
  const ogUrl = new URL('/api/og', process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani.in')
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  ogUrl.searchParams.set('title', article.title)
  ogUrl.searchParams.set('type', 'ലേഖനം')
  if (article.cover_image_url) {
    ogUrl.searchParams.set('image', article.cover_image_url)
  }
  const imageUrl = ogUrl.toString()

  return {
    title: article.title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: article.published_at || undefined,
      authors: article.author_name ? [article.author_name] : undefined,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}


import Image from 'next/image'

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const [{ data: article }, settings] = await Promise.all([
    getArticleBySlug(slug),
    getSettings()
  ])

  if (!article) {
    notFound()
  }

  const hideAuthor = settings.hide_article_author === 'true'

  return (
<<<<<<< HEAD
    <main className="min-h-screen pb-24 pt-[102px]">
=======
    <main className="min-h-screen pb-24">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
      {/* Cover Image Section */}
      {article.cover_image_url && (
        <div className="relative w-full h-[40vh] md:h-[60vh] max-h-[600px] bg-[#e8e4d9] mb-12 md:mb-16">
          <Image
            src={article.cover_image_url}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      {/* Article Header */}
      <article className="mx-auto max-w-[800px] px-6 sm:px-10">
<<<<<<< HEAD
        <header className="mb-12 text-center pt-8">
=======
        <header className="mb-12 text-center">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
          <div className="flex items-center justify-center gap-4 text-[13px] font-bold text-[#4a3d2f] uppercase tracking-widest mb-6">
            <span>{article.published_at ? formatDate(article.published_at) : 'Unpublished'}</span>
            {article.read_time_minutes > 0 && (
              <>
                <span>•</span>
                <span>{article.read_time_minutes} MIN READ</span>
              </>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-[#2c241b] mb-6">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#4a3d2f] mb-8 max-w-3xl mx-auto">
              {article.excerpt}
            </p>
          )}

          {!hideAuthor && (
            <div className="flex items-center justify-center gap-3">
              {article.author_image_url && (
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#e8e4d9]">
                  <Image src={article.author_image_url} alt={article.author_name || 'Author'} fill className="object-cover" />
                </div>
              )}
              <span className="text-sm font-bold text-[#2c241b]">{article.author_name || 'Admin'}</span>
            </div>
          )}
        </header>

        {/* Article Content */}
        <div className="prose prose-lg md:prose-xl max-w-none prose-stone text-[#2c241b] mx-auto">
          <ArticleContent content={article.content} />
        </div>
      </article>
    </main>
  )
}
