import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getLeaderboard } from '@/lib/queries/scores'
import { BookOpen, Trophy, Star, User } from 'lucide-react'
import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'എന്റെ പ്രൊഫൈൽ | My Profile - Sarani',
}

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const adminSupabase = createAdminClient()

  // Fetch own profile + articles + scores
  const [profileResult, articlesResult] = await Promise.all([
    adminSupabase.from('profiles').select('*').eq('id', user.id).single(),
    adminSupabase.from('articles').select(`
      id, title, slug, excerpt, read_time_minutes, published_at, is_published,
      article_scores(final_score)
    `).eq('author_id', user.id).order('published_at', { ascending: false }),
  ])

  const profile = profileResult.data
  const articles = articlesResult.data || []

  const scores = articles
    .filter((a) => a.is_published)
    .map((a) => (a.article_scores as any)?.[0]?.final_score)
    .filter((s) => s != null) as number[]
  const totalPoints = scores.reduce((s, v) => s + v, 0)
  const avgScore = scores.length ? Math.round((totalPoints / scores.length) * 10) / 10 : null

  const leaderboard = await getLeaderboard()
  const entry = leaderboard.find((l) => l.key === user.id)

  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16 bg-[#fcf9f2]">
=======
      <header className="border-b border-[#e8e4d9] py-12 lg:py-16 bg-[#fcf9f2]">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-[#e8e4d9] flex items-center justify-center">
              <User size={32} className="text-[#4a3d2f]" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#e6c27a]">My Profile</p>
              <h1 className="text-3xl font-black text-[#2c241b]">{profile?.full_name || user.email}</h1>
              {profile?.school_name && (
                <p className="text-[#4a3d2f] text-sm mt-1">
                  {profile.school_name}{profile.class_name ? ` · ${profile.class_name}` : ''}
                </p>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-[#fdf6e3] border border-[#dcd8cc] rounded-xl px-5 py-3">
              <BookOpen size={20} className="text-[#e6c27a]" />
              <div>
                <p className="text-2xl font-black text-[#2c241b]">{articles.filter((a) => a.is_published).length}</p>
                <p className="text-xs text-[#4a3d2f]/60">Published</p>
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
            {entry && (
              <div className="flex items-center gap-2 bg-[#fdf6e3] border border-[#dcd8cc] rounded-xl px-5 py-3">
                <Trophy size={20} className="text-[#e6c27a]" />
                <div>
                  <p className="text-2xl font-black text-[#2c241b]">#{entry.rank}</p>
                  <p className="text-xs text-[#4a3d2f]/60">Rank · Avg {avgScore}/10</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-10">
        <h2 className="text-2xl font-black text-[#2c241b] mb-8 border-b border-[#e8e4d9] pb-4">എന്റെ ലേഖനങ്ങൾ</h2>

        {articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dcd8cc] bg-[#fdf6e3] py-16 text-center">
            <p className="text-[#666655] font-semibold">ഇതുവരെ ലേഖനങ്ങൾ ഒന്നും ഇല്ല.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {articles.map((article) => {
              const score = (article.article_scores as any)?.[0]?.final_score
              return (
                <div key={article.id} className="flex justify-between items-start gap-4 rounded-xl border border-[#dcd8cc] bg-[#fdf6e3] px-5 py-4">
                  <div className="flex-1 min-w-0">
                    {article.is_published ? (
                      <Link href={`/articles/${article.slug}`} className="font-bold text-[#2c241b] hover:underline line-clamp-1">
                        {article.title}
                      </Link>
                    ) : (
                      <p className="font-bold text-[#4a3d2f]/60 line-clamp-1">{article.title}</p>
                    )}
                    <p className="text-xs text-[#4a3d2f]/50 mt-1">
                      {article.is_published ? 'Published' : 'Draft'} · {article.read_time_minutes ?? 5} min read
                    </p>
                  </div>
                  {score != null ? (
                    <div className="flex-shrink-0 text-center">
                      <p className="text-xl font-black text-[#e6c27a]">{score}</p>
                      <p className="text-xs text-[#4a3d2f]/60">score</p>
                    </div>
                  ) : (
                    <span className="text-xs text-[#4a3d2f]/30 flex-shrink-0">Not scored</span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
