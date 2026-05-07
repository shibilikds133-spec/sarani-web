import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getIssueBySlug } from '@/lib/queries/issues'
import { getArticlesByIssueId } from '@/lib/queries/articles'
import { ArticleCard } from '@/components/public/ArticleCard'
import { getSettings } from '@/lib/queries/settings'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { data: issue } = await getIssueBySlug(slug)

  if (!issue) {
    return { title: 'ലക്കം കണ്ടെത്താനായില്ല' }
  }

  const title = `${issue.title} - ലക്കം ${issue.issue_number} | സരണി`
  const description = issue.description || `സരണി മലയാളം ഡിജിറ്റൽ മാഗസിൻ - ലക്കം ${issue.issue_number}.`
  
<<<<<<< HEAD
  const ogUrl = new URL('/api/og', process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani-web-master.vercel.app')
=======
  const ogUrl = new URL('/api/og', process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani.in')
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  ogUrl.searchParams.set('title', `${issue.title} - ലക്കം ${issue.issue_number}`)
  ogUrl.searchParams.set('type', 'ലക്കം')
  if (issue.cover_image_url) {
    ogUrl.searchParams.set('image', issue.cover_image_url)
  }
  const imageUrl = ogUrl.toString()

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: issue.title,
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


export default async function IssueDetailPage({ params }: PageProps) {
  const { slug } = await params
  const [{ data: issue }, settings] = await Promise.all([
    getIssueBySlug(slug),
    getSettings()
  ])

  if (!issue) {
    notFound()
  }

  const { data: articles } = await getArticlesByIssueId(issue.id)
  const hideAuthor = settings.hide_article_author === 'true'

  return (
<<<<<<< HEAD
    <main className="min-h-screen pb-24 pt-[102px]">
      {/* Issue Header */}
      <header className="border-b border-[#e8e4d9] pt-32 pb-16 lg:pt-40 lg:pb-24">
=======
    <main className="min-h-screen pb-24">
      {/* Issue Header */}
      <header className="border-b border-[#e8e4d9] py-16 lg:py-24">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto flex w-full max-w-[1672px] flex-col items-center gap-12 px-6 md:flex-row sm:px-10 lg:px-[50px]">
          
          {/* Cover Image */}
          <div className="relative aspect-[3/4] w-full max-w-[320px] flex-shrink-0 overflow-hidden rounded-[8px] border border-[#dcd8cc] shadow-[0_12px_30px_rgba(44,36,27,0.12)] bg-[#e8e4d9]">
            {issue.cover_image_url ? (
              <Image alt={issue.title} className="object-cover" fill src={issue.cover_image_url} priority sizes="(max-width: 640px) 100vw, 320px" />
            ) : (
              <div className="flex h-full items-center justify-center text-5xl font-black text-[#4a3d2f]/20">
                #{issue.issue_number}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-[14px] font-bold uppercase tracking-widest text-[#4a3d2f] mb-4">
              ലക്കം {issue.issue_number}
            </p>
            <h1 className="text-5xl md:text-6xl font-black leading-[0.9] text-[#2c241b] mb-6">
              {issue.title}
            </h1>
            {issue.description && (
              <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#4a3d2f] max-w-3xl">
                {issue.description}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Articles Section */}
      <section className="mx-auto w-full max-w-[1672px] px-6 py-16 sm:px-10 lg:px-[50px]">
        <h2 className="mb-10 text-3xl font-black text-[#2c241b]">ഈ ലക്കത്തിലെ ലേഖനങ്ങൾ</h2>
        
        {articles && articles.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map((article) => {
              const formattedDate = article.published_at 
                ? new Date(article.published_at).toLocaleDateString('ml-IN', { year: 'numeric', month: 'long', day: 'numeric' })
                : ''
              
              return (
                <div key={article.id} className="group flex flex-col gap-4">
                  <Link href={`/articles/${article.slug}`} className="relative aspect-[1.6/1] w-full overflow-hidden rounded-[6px] bg-[#e8e4d9] border border-[#dcd8cc]">
                    {article.cover_image_url ? (
                      <Image
                        src={article.cover_image_url}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#4a3d2f]/40">
                        ലേഖനം
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-col flex-1">
                    <Link href={`/articles/${article.slug}`}>
                      <h3 className="text-[18px] font-black leading-[1.3] text-[#2c241b] group-hover:underline mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    {article.excerpt && (
                      <p className="text-[14px] font-medium leading-relaxed text-[#4a3d2f] line-clamp-2 mb-3">
                        {article.excerpt}
                      </p>
                    )}
                    <div className="mt-auto flex flex-col gap-1">
                      {!hideAuthor && (
                        <span className="text-[13px] font-bold text-[#2c241b]">{article.author_name || 'Admin'}</span>
                      )}
                      <span className="text-[12px] font-semibold text-[#666655]">{formattedDate}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="rounded-[8px] border border-dashed border-[#dcd8cc] py-24 text-center">
            <p className="text-[16px] font-semibold text-[#666655]">ഈ ലക്കത്തിൽ ഇതുവരെ ലേഖനങ്ങൾ പ്രസിദ്ധീകരിച്ചിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
