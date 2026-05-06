import Link from 'next/link'
import Image from 'next/image'

type IssueCardProps = {
  issue: {
    id: string
    title: string
    slug: string
    description: string | null
    cover_image_url: string | null
    issue_number: number | null
    published_at: string | null
  }
}

export function IssueCard({ issue }: IssueCardProps) {
  return (
    <Link
      className="group flex flex-col overflow-hidden rounded-lg border border-sarani-line bg-white transition-all hover:shadow-md"
      href={`/issues/${issue.slug}`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100">
        {issue.cover_image_url ? (
          <Image
            alt={issue.title}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            fill
            src={issue.cover_image_url}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">
            <span className="text-4xl font-bold">#{issue.issue_number}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-sarani-gold">
          Issue {issue.issue_number ?? '-'}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-sarani-ink group-hover:text-sarani-leaf">
          {issue.title}
        </h3>
        {issue.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {issue.description}
          </p>
        )}
      </div>
    </Link>
  )
}
