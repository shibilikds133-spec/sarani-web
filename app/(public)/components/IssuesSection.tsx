import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getPublishedIssues } from '@/lib/queries/issues'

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

export async function IssuesSection() {
  const { data: issuesData } = await getPublishedIssues()

  const dynamicIssues = (issuesData || []).map((issue) => ({
    title: issue.title,
    issue: `ഇഷ്യൂ ${issue.issue_number}`,
    image: issue.cover_image_url || '/sarani/issue-april.png',
    href: `/issues/${issue.slug}`,
  }))

  const displayIssues = [
    ...dynamicIssues,
    ...fallbackIssues.slice(dynamicIssues.length),
  ].slice(0, 4)

  return (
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
  )
}

export function IssuesSectionSkeleton() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div className="h-5 w-36 animate-pulse rounded bg-[#e8e4d9]" />
        <div className="hidden h-4 w-24 animate-pulse rounded bg-[#e8e4d9] lg:block" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-[6px] border border-[#e8e4d9] bg-[#fdf6e3] shadow-[0_6px_17px_rgba(0,0,0,0.08)]"
          >
            <div className="aspect-[1.52/1] animate-pulse bg-[#e8e4d9]" />
            <div className="flex min-h-[82px] items-end justify-between gap-4 px-4 pb-4 pt-5">
              <div className="space-y-3">
                <div className="h-4 w-24 animate-pulse rounded bg-[#e8e4d9]" />
                <div className="h-3 w-16 animate-pulse rounded bg-[#e8e4d9]" />
              </div>
              <div className="h-8 w-16 animate-pulse rounded-[5px] bg-[#e8e4d9]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
