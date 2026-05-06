import Link from 'next/link'
import { formatDate } from '@/lib/utils/formatDate'
import { getSettings } from '@/lib/queries/settings'

type ArticleCardData = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  author_name: string | null
  read_time_minutes: number | null
  published_at: string | null
}

export async function ArticleCard({ article }: { article: ArticleCardData }) {
  const settings = await getSettings()
  const hideAuthor = settings.hide_article_author === 'true'

  return (
    <article className="rounded-md border border-[#dcd8cc] bg-[#fdf6e3] p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-[#e6c27a]">
        {article.published_at ? formatDate(article.published_at) : 'Draft'}
      </p>
      <h2 className="mt-3 text-xl font-semibold leading-snug text-[#2c241b]">
        <Link href={`/articles/${article.slug}`} className="hover:underline">{article.title}</Link>
      </h2>
      {article.excerpt ? <p className="mt-3 text-sm leading-6 text-[#4a3d2f]">{article.excerpt}</p> : null}
      <p className="mt-5 text-xs text-[#4a3d2f]/70 font-medium">
        {!hideAuthor && (
          <>{article.author_name ?? 'Sarani'} · </>
        )}
        {article.read_time_minutes ?? 5} min read
      </p>
    </article>
  )
}
