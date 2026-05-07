import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getLeaderboard } from '@/lib/queries/scores'
import { BookOpen, Trophy, Star } from 'lucide-react'

type PageProps = { params: Promise<{ name: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { name } = await params
  const decodedName = decodeURIComponent(name)
  return {
    title: `${decodedName} | Authors - Sarani`,
    description: `${decodedName}-ന്റെ ലേഖനങ്ങൾ സരണി മാഗസിനിൽ.`,
  }
}

export default async function AuthorProfilePage({ params }: PageProps) {
  const { name } = await params
  const decodedName = decodeURIComponent(name)
  const supabase = await createClient()

  const { data: articles } = await supabase
    .from('articles')
    .select(`
      id, title, slug, excerpt, cover_image_url, published_at, read_time_minutes,
      article_scores(final_score)
    `)
    .eq('is_published', true)
    .eq('author_name', decodedName)
    .order('published_at', { ascending: false })

  if (!articles || articles.length === 0) notFound()

  // Compute stats
  const scores = articles
    .map((a) => (a.article_scores as any)?.[0]?.final_score)
    .filter((s) => s != null) as number[]
  const totalPoints = scores.reduce((s, v) => s + v, 0)
  const avgScore = scores.length ? Math.round((totalPoints / scores.length) * 10) / 10 : null

  // Get rank from leaderboard
  const leaderboard = await getLeaderboard()
  const entry = leaderboard.find((l) => l.display_name === decodedName)

  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16 bg-[#fcf9f2]">
=======
      <header className="border-b border-[#e8e4d9] py-12 lg:py-16 bg-[#fcf9f2]">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
          <p className="text-sm font-bold uppercase tracking-widest text-[#e6c27a] mb-2">Author</p>
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">{decodedName}</h1>
          {entry?.school && <p className="mt-2 text-[#4a3d2f]">{entry.school}{entry.class_name ? ` · ${entry.class_name}` : ''}</p>}

          {/* Stats row */}
          <div className="mt-8 flex flex-wrap gap-6">
            <div className="flex items-center gap-2 bg-[#fdf6e3] border border-[#dcd8cc] rounded-xl px-5 py-3">
              <BookOpen size={20} className="text-[#e6c27a]" />
              <div>
                <p className="text-2xl font-black text-[#2c241b]">{articles.length}</p>
                <p className="text-xs text-[#4a3d2f]/60">Articles</p>
              </div>
            </div>
            {totalPoints > 0 && (
              <div className="flex items-center gap-2 bg-[#fdf6e3] border border-[#dcd8cc] rounded-xl px-5 py-3">
                <Star size={20} className="text-[#e6c27a]" />
                <div>
                  <p className="text-2xl font-black text-[#2c241b]">{totalPoints}</p>
                  <p className="text-xs text-[#4a3d2f]/60">Total Points</p>
                </div>
              </div>
            )}
            {avgScore != null && (
              <div className="flex items-center gap-2 bg-[#fdf6e3] border border-[#dcd8cc] rounded-xl px-5 py-3">
                <Trophy size={20} className="text-[#e6c27a]" />
                <div>
                  <p className="text-2xl font-black text-[#2c241b]">#{entry?.rank ?? '—'}</p>
                  <p className="text-xs text-[#4a3d2f]/60">Rank · Avg {avgScore}/10</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-10">
        <h2 className="text-2xl font-black text-[#2c241b] mb-8 border-b border-[#e8e4d9] pb-4">ലേഖനങ്ങൾ</h2>
        <div className="space-y-4">
          {articles.map((article) => {
            const score = (article.article_scores as any)?.[0]?.final_score
            return (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="group flex justify-between items-start gap-4 rounded-xl border border-[#dcd8cc] bg-[#fdf6e3] px-5 py-4 transition hover:border-[#e6c27a] hover:shadow-sm"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[#2c241b] group-hover:underline line-clamp-2">{article.title}</h3>
                  {article.excerpt && (
                    <p className="mt-1 text-sm text-[#4a3d2f]/70 line-clamp-1">{article.excerpt}</p>
                  )}
                  <p className="mt-2 text-xs text-[#4a3d2f]/50">{article.read_time_minutes ?? 5} min read</p>
                </div>
                {score != null && (
                  <div className="flex-shrink-0 text-center">
                    <p className="text-xl font-black text-[#e6c27a]">{score}</p>
                    <p className="text-xs text-[#4a3d2f]/60">score</p>
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      </section>
    </main>
  )
}
