import { notFound } from 'next/navigation'
import { ArticleForm } from '@/components/admin/ArticleForm'
import { ScoreForm } from '@/components/admin/ScoreForm'
import { getAdminArticleById } from '@/lib/queries/articles'
import { getAdminIssues } from '@/lib/queries/issues'
import { getArticleScore } from '@/lib/queries/scores'

type EditArticlePageProps = {
  params: Promise<{ id: string }>
}

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  const { id } = await params
  const [{ data: article }, { data: issues }, currentScore] = await Promise.all([
    getAdminArticleById(id),
    getAdminIssues(),
    getArticleScore(id),
  ])

  if (!article) {
    notFound()
  }

  return (
    <main className="py-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Editorial content</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Edit Article</h1>
        <p className="mt-2 text-sm text-slate-600">Update article metadata, issue relation, cover URL, and TipTap content.</p>
      </div>
      <div className="mt-8 max-w-3xl">
        <ArticleForm article={article} issues={issues ?? []} />
        <ScoreForm articleId={id} currentScore={currentScore} />
      </div>
    </main>
  )
}

