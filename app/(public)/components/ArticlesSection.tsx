import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getPublishedArticles } from '@/lib/queries/articles'
import { getSettings } from '@/lib/queries/settings'

const fallbackPopularArticles = [
  {
    title: 'സ്വപ്നങ്ങൾക്കൊരു ചിറക്',
    author: 'ആര്യൻ തോമസ്',
    date: 'മേയ് 10, 2024',
    image: '/sarani/article-sun.png',
    href: '/articles/swapnangalkkoru-chirak',
  },
  {
    title: 'വായന ഒരു ജീവിതശൈലി',
    author: 'നിമിഷ കെ.',
    date: 'മേയ് 08, 2024',
    image: '/sarani/article-book.png',
    href: '/articles/vayana-oru-jeevithashaili',
  },
  {
    title: 'പരിസ്ഥിതി: നമ്മോട് ഉത്തരവാദിത്വം',
    author: 'അലീന മാത്യു',
    date: 'മേയ് 05, 2024',
    image: '/sarani/article-plant.png',
    href: '/articles/paristhithi-utharavadithwam',
  },
]

export async function ArticlesSection() {
  const [{ data: articlesData }, settings] = await Promise.all([
    getPublishedArticles(10),
    getSettings(),
  ])

  const hideAuthor = settings.hide_article_author === 'true'

  const dynamicArticles = (articlesData || []).map((article) => {
    const formattedDate = article.published_at
      ? new Date(article.published_at).toLocaleDateString('ml-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : ''
    return {
      title: article.title,
      author: article.author_name || 'Admin',
      date: formattedDate,
      image: article.cover_image_url || '/sarani/article-sun.png',
      href: `/articles/${article.slug}`,
    }
  })

  const displayPopularArticles = [
    ...dynamicArticles,
    ...fallbackPopularArticles.slice(dynamicArticles.length),
  ].slice(0, 3)

  return (
    <aside className="border-t border-[#e8e4d9] pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[18px] font-bold leading-none text-[#2c241b]">ജനപ്രിയ ലേഖനങ്ങൾ</h2>
        <Link
          href="/articles"
          className="flex items-center gap-2 text-[12px] font-semibold text-[#2c241b]"
        >
          കൂടുതൽ കാണുക
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="space-y-6">
        {displayPopularArticles.map((article) => (
          <Link
            href={article.href}
            key={article.title}
            className="group grid grid-cols-[136px_minmax(0,1fr)] gap-4"
          >
            <div className="relative h-[64px] overflow-hidden rounded-[5px] bg-[#f4efe4]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="136px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 pt-0.5">
              <h3 className="line-clamp-2 text-[15px] font-bold leading-[1.35] text-[#2c241b] group-hover:underline">
                {article.title}
              </h3>
              {!hideAuthor && (
                <p className="mt-1 text-[12px] font-semibold text-[#4a3d2f]">{article.author}</p>
              )}
              <p className="mt-1 text-[12px] font-medium text-[#4a3d2f]">{article.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  )
}

export function ArticlesSectionSkeleton() {
  return (
    <aside className="border-t border-[#e8e4d9] pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
      <div className="mb-6 flex items-center justify-between">
        <div className="h-5 w-40 animate-pulse rounded bg-[#e8e4d9]" />
        <div className="h-4 w-24 animate-pulse rounded bg-[#e8e4d9]" />
      </div>
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="grid grid-cols-[136px_minmax(0,1fr)] gap-4">
            <div className="h-[64px] animate-pulse rounded-[5px] bg-[#e8e4d9]" />
            <div className="space-y-2 pt-0.5">
              <div className="h-4 w-full animate-pulse rounded bg-[#e8e4d9]" />
              <div className="h-3 w-3/4 animate-pulse rounded bg-[#e8e4d9]" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-[#e8e4d9]" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
