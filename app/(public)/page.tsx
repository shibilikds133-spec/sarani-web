<<<<<<< HEAD
import { Suspense } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { getImageProps } from 'next/image'
import Link from 'next/link'
import {
  BookOpen,
=======
export const dynamic = 'force-dynamic'
export const revalidate = 0

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Download,
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  PenLine,
  Trophy,
  UsersRound,
} from 'lucide-react'

<<<<<<< HEAD
import { getPublicStats } from '@/lib/queries/public'
import { getSettings } from '@/lib/queries/settings'
import { IssuesSection, IssuesSectionSkeleton } from './components/IssuesSection'
import { ArticlesSection, ArticlesSectionSkeleton } from './components/ArticlesSection'
=======
import { getPublishedIssues } from '@/lib/queries/issues'
import { getPublishedArticles } from '@/lib/queries/articles'
import { getPublicStats } from '@/lib/queries/public'
import { getSettings } from '@/lib/queries/settings'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

export const metadata: Metadata = {
  title: 'സരണി | Sarani',
  description: 'Malayalam digital magazine guest homepage.',
}

<<<<<<< HEAD
=======
const fallbackIssues = [
  {
    title: 'ഏപ്രിൽ 2026',
    issue: 'ഇഷ്യൂ 26',
    image: '/sarani/issue-april.png',
    href: '/issues/april-2026',
  },
  {
    title: 'മാർച്ച് 2026',
    issue: 'ഇഷ്യൂ 25',
    image: '/sarani/issue-march.png',
    href: '/issues/march-2026',
  },
  {
    title: 'ഫെബ്രുവരി 2026',
    issue: 'ഇഷ്യൂ 24',
    image: '/sarani/issue-february.png',
    href: '/issues/february-2026',
  },
  {
    title: 'ജനുവരി 2026',
    issue: 'ഇഷ്യൂ 23',
    image: '/sarani/issue-january.png',
    href: '/issues/january-2026',
  },
]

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

>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
const fallbackStats = [
  { label: 'ഇഷ്യൂസ്', value: '25+', icon: BookOpen },
  { label: 'ലേഖനങ്ങൾ', value: '500+', icon: PenLine },
  { label: 'വായനക്കാർ', value: '10K+', icon: UsersRound },
  { label: 'അവാർഡുകൾ', value: '15+', icon: Trophy },
]

const heroFallback = {
  title: 'സരണി',
  description:
    'ചിന്തകൾക്ക് ചിറക് നൽകുന്ന വിദ്യാർത്ഥികളുടെ സ്വന്തം വേദി.\nലേഖനങ്ങൾ, കഥകൾ, സംസ്കാരം, വിമർശനം, സമകാലിക ചിന്ത.',
  imageUrl: '/sarani/hero-scene.png',
  imageAlt: 'സരണി മാസികയുടെ പുതിയ ലക്കം',
  primaryText: 'ലേറ്റസ്റ്റ് ലേഖനങ്ങൾ വായിക്കൂ',
  primaryHref: '/articles',
  secondaryText: 'PDF പതിപ്പ് ഡൗൺലോഡ് ചെയ്യുക',
  secondaryHref: '/issues',
}

function settingValue(value: string | undefined, fallback: string) {
  const trimmed = value?.trim()
  return trimmed ? trimmed : fallback
}

function safePathOrUrl(value: string | undefined, fallback: string) {
  const trimmed = value?.trim()
  if (!trimmed) return fallback
  if (trimmed.startsWith('/')) return trimmed

  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : fallback
  } catch {
    return fallback
  }
}

export default async function HomePage() {
<<<<<<< HEAD
  // Only fetch hero/stats here — fast, cached. Issues & articles stream in via Suspense.
  const [publicStats, settings] = await Promise.all([
    getPublicStats(),
    getSettings(),
=======
  const [
    { data: issuesData },
    { data: articlesData },
    publicStats,
    settings
  ] = await Promise.all([
    getPublishedIssues(),
    getPublishedArticles(10),
    getPublicStats(),
    getSettings()
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  ])

  const hero = {
    title: settingValue(settings.home_hero_title, heroFallback.title),
    description: settingValue(settings.home_hero_description, heroFallback.description),
    imageUrl: safePathOrUrl(settings.home_hero_image_url, heroFallback.imageUrl),
    imageAlt: settingValue(settings.home_hero_image_alt, heroFallback.imageAlt),
    primaryText: settingValue(settings.home_hero_primary_text, heroFallback.primaryText),
    primaryHref: safePathOrUrl(settings.home_hero_primary_href, heroFallback.primaryHref),
<<<<<<< HEAD
  }
  const heroDescriptionLines = hero.description.split('\n')

  // Merge stats
  const displayStats = fallbackStats.map((stat) => {
=======
    secondaryText: settingValue(settings.home_hero_secondary_text, heroFallback.secondaryText),
    secondaryHref: safePathOrUrl(settings.home_hero_secondary_href, heroFallback.secondaryHref),
  }
  const heroDescriptionLines = hero.description.split('\n')
  const hideAuthor = settings.hide_article_author === 'true'

  // Map dynamic issues
  const dynamicIssues = (issuesData || []).map(issue => ({
    title: issue.title,
    issue: `ഇഷ്യൂ ${issue.issue_number}`,
    image: issue.cover_image_url || '/sarani/issue-april.png',
    href: `/issues/${issue.slug}`,
  }))

  // Combine dynamic and static issues, ensuring 4 items
  const displayIssues = [
    ...dynamicIssues,
    ...fallbackIssues.slice(dynamicIssues.length)
  ].slice(0, 4)

  // Map dynamic articles
  const dynamicArticles = (articlesData || []).map(article => {
    const formattedDate = article.published_at
      ? new Date(article.published_at).toLocaleDateString('ml-IN', { year: 'numeric', month: 'long', day: 'numeric' })
      : ''
    return {
      title: article.title,
      author: article.author_name || 'Admin',
      date: formattedDate,
      image: article.cover_image_url || '/sarani/article-sun.png',
      href: `/articles/${article.slug}`,
    }
  })

  // Combine dynamic and static articles, ensuring 3 items
  const displayPopularArticles = [
    ...dynamicArticles,
    ...fallbackPopularArticles.slice(dynamicArticles.length)
  ].slice(0, 3)

  // Merge stats
  const displayStats = fallbackStats.map(stat => {
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
    if (stat.label === 'ഇഷ്യൂസ്' && publicStats.publishedIssues > 0) {
      return { ...stat, value: `${publicStats.publishedIssues}+` }
    }
    if (stat.label === 'ലേഖനങ്ങൾ' && publicStats.publishedArticles > 0) {
      return { ...stat, value: `${publicStats.publishedArticles}+` }
    }
    return stat
  })
<<<<<<< HEAD

  // Responsive Art Direction configuration
  const commonImgProps = { alt: hero.imageAlt, fill: true, priority: true, quality: 100, sizes: '100vw' }
  const { props: { srcSet: desktop } } = getImageProps({
    ...commonImgProps,
    src: settings.hero_image_desktop || settings.home_hero_image_url || heroFallback.imageUrl,
  })
  const { props: { srcSet: tablet } } = getImageProps({
    ...commonImgProps,
    src: settings.hero_image_tablet || settings.home_hero_image_url || heroFallback.imageUrl,
  })
  const { props: { srcSet: mobile, ...restImgProps } } = getImageProps({
    ...commonImgProps,
    src: settings.hero_image_mobile || settings.home_hero_image_url || heroFallback.imageUrl,
  })

  return (
    <main className="min-h-screen bg-[#fdf6e3] text-[#2c241b]">
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-[#e8e4d9] bg-[#fdf6e3]">
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[61%] lg:min-w-[660px]">
          <picture>
            <source media="(min-width: 1025px)" srcSet={desktop} />
            <source media="(min-width: 768px)" srcSet={tablet} />
            <source media="(max-width: 767px)" srcSet={mobile} />
            <img {...restImgProps} className="object-cover object-right-bottom w-full h-full" />
          </picture>
          <div className="absolute inset-0 bg-[#fdf6e3]/70 lg:hidden" />
          <div className="absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-[#fdf6e3] via-[#fdf6e3]/80 to-transparent lg:block" />
=======
  return (
    <main className="min-h-screen bg-[#fdf6e3] text-[#2c241b]">
      <section className="relative isolate overflow-hidden border-b border-[#e8e4d9] bg-[#fdf6e3]">
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[61%] min-w-[660px] lg:block">
          <img
            src={hero.imageUrl}
            alt={hero.imageAlt}
            className="h-full w-full object-cover object-right-bottom"
          />
          <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#fdf6e3] via-[#fdf6e3]/80 to-transparent" />
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        </div>

        <div className="mx-auto flex min-h-[462px] w-full px-6 sm:px-10 lg:px-[50px]">
          <div className="flex w-full max-w-[670px] flex-col justify-center pb-8 pt-[130px] lg:pt-[150px]">
<<<<<<< HEAD
=======


>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
            <h1 className="mt-7 text-[clamp(4.5rem,7.3vw,8.25rem)] font-suparna font-normal leading-[0.82] text-black suparna-bold">
              kcWn
            </h1>

            <p className="mt-6 max-w-[650px] text-[19px] font-semibold leading-[1.75] text-[#4a3d2f]">
              {heroDescriptionLines.map((line, index) => (
                <span key={`${line}-${index}`}>
                  {line}
                  {index < heroDescriptionLines.length - 1 && <br />}
                </span>
              ))}
            </p>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row">
              <Link
                href={hero.primaryHref}
                className="inline-flex h-[54px] min-w-[270px] items-center justify-center gap-3 rounded-[5px] bg-[#e6c27a] px-7 text-[15px] font-semibold text-[#2c241b] shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition hover:bg-[#d8b56d]"
              >
                <BookOpen size={22} strokeWidth={1.9} />
                {hero.primaryText}
              </Link>
            </div>

            <dl className="mt-10 grid max-w-[650px] grid-cols-2 gap-y-6 sm:grid-cols-4">
              {displayStats.map((item, index) => {
                const Icon = item.icon

                return (
                  <div
                    className={`flex min-h-[50px] items-center gap-4 sm:pr-6 ${
                      index > 0 ? 'sm:border-l sm:border-[#e8e4d9] sm:pl-8' : ''
                    }`}
                    key={item.label}
                  >
                    <Icon size={31} strokeWidth={1.8} />
                    <div>
                      <dt className="text-[21px] font-bold leading-none">{item.value}</dt>
                      <dd className="mt-2 text-[12px] font-medium text-[#292929]">
                        {item.label}
                      </dd>
                    </div>
                  </div>
                )
              })}
            </dl>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* Issues + Articles — streamed in via Suspense */}
      <section className="mx-auto grid w-full gap-8 px-6 py-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-12 lg:px-[50px]">
        <Suspense fallback={<IssuesSectionSkeleton />}>
          <IssuesSection />
        </Suspense>

        <Suspense fallback={<ArticlesSectionSkeleton />}>
          <ArticlesSection />
        </Suspense>
=======
      <section className="mx-auto grid w-full gap-8 px-6 py-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-12 lg:px-[50px]">
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-[18px] font-bold leading-none text-[#2c241b]">പുതിയ ഇഷ്യുകൾ</h2>
            <Link
              href="/issues"
              className="hidden items-center gap-2 text-[12px] font-semibold text-[#2c241b] lg:flex"
            >
              കൂടുതൽ കാണുക
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {displayIssues.map((issue) => (
              <Link
                href={issue.href}
                key={issue.issue}
                className="group overflow-hidden rounded-[6px] border border-[#e8e4d9] bg-[#fdf6e3] shadow-[0_6px_17px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
              >
                <div className="relative aspect-[1.52/1] overflow-hidden bg-[#f4efe4]">
                  <Image
                    src={issue.image}
                    alt={issue.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-h-[82px] items-end justify-between gap-4 px-4 pb-4 pt-5">
                  <div>
                    <h3 className="text-[15px] font-bold leading-none text-[#2c241b]">{issue.title}</h3>
                    <p className="mt-4 text-[13px] font-bold leading-none text-[#2c241b]">{issue.issue}</p>
                  </div>
                  <span className="inline-flex h-8 items-center rounded-[5px] border border-[#aeb0b2] px-4 text-[12px] font-bold text-[#2c241b] transition group-hover:border-[#2c241b]">
                    കാണുക
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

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
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
      </section>
    </main>
  )
}
