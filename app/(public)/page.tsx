import { Suspense } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { getImageProps } from 'next/image'
import Link from 'next/link'
import {
  BookOpen,
  PenLine,
  Trophy,
  UsersRound,
} from 'lucide-react'

import { getPublicStats } from '@/lib/queries/public'
import { getSettings } from '@/lib/queries/settings'
import { IssuesSection, IssuesSectionSkeleton } from './components/IssuesSection'
import { ArticlesSection, ArticlesSectionSkeleton } from './components/ArticlesSection'

export const metadata: Metadata = {
  title: 'സരണി | Sarani',
  description: 'Malayalam digital magazine guest homepage.',
}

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
  // Only fetch hero/stats here — fast, cached. Issues & articles stream in via Suspense.
  const [publicStats, settings] = await Promise.all([
    getPublicStats(),
    getSettings(),
  ])

  const hero = {
    title: settingValue(settings.home_hero_title, heroFallback.title),
    description: settingValue(settings.home_hero_description, heroFallback.description),
    imageUrl: safePathOrUrl(settings.home_hero_image_url, heroFallback.imageUrl),
    imageAlt: settingValue(settings.home_hero_image_alt, heroFallback.imageAlt),
    primaryText: settingValue(settings.home_hero_primary_text, heroFallback.primaryText),
    primaryHref: safePathOrUrl(settings.home_hero_primary_href, heroFallback.primaryHref),
  }
  const heroDescriptionLines = hero.description.split('\n')

  // Merge stats
  const displayStats = fallbackStats.map((stat) => {
    if (stat.label === 'ഇഷ്യൂസ്' && publicStats.publishedIssues > 0) {
      return { ...stat, value: `${publicStats.publishedIssues}+` }
    }
    if (stat.label === 'ലേഖനങ്ങൾ' && publicStats.publishedArticles > 0) {
      return { ...stat, value: `${publicStats.publishedArticles}+` }
    }
    return stat
  })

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
        </div>

        <div className="mx-auto flex min-h-[462px] w-full px-6 sm:px-10 lg:px-[50px]">
          <div className="flex w-full max-w-[670px] flex-col justify-center pb-8 pt-[130px] lg:pt-[150px]">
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

      {/* Issues + Articles — streamed in via Suspense */}
      <section className="mx-auto grid w-full gap-8 px-6 py-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-12 lg:px-[50px]">
        <Suspense fallback={<IssuesSectionSkeleton />}>
          <IssuesSection />
        </Suspense>

        <Suspense fallback={<ArticlesSectionSkeleton />}>
          <ArticlesSection />
        </Suspense>
      </section>
    </main>
  )
}
