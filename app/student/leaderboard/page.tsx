import { Metadata } from 'next'
import React from 'react'
import { getLeaderboard } from '@/lib/queries/scores'
import { Trophy, Medal, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'ലീഡർബോർഡ് | Leaderboard - Sarani',
  description: 'സരണി ഡിജിറ്റൽ മാഗസിനിലെ ഏറ്റവും മികച്ച എഴുത്തുകാർ.',
}

const rankStyles: Record<number, { bg: string; text: string; icon: React.ReactElement; border: string }> = {
  1: { bg: 'bg-gradient-to-br from-yellow-50 to-amber-100', text: 'text-yellow-700', border: 'border-yellow-300', icon: <Trophy size={22} className="text-yellow-500" /> },
  2: { bg: 'bg-gradient-to-br from-slate-50 to-slate-100', text: 'text-slate-600', border: 'border-slate-300', icon: <Medal size={22} className="text-slate-400" /> },
  3: { bg: 'bg-gradient-to-br from-orange-50 to-amber-50', text: 'text-orange-600', border: 'border-orange-200', icon: <Medal size={22} className="text-orange-400" /> },
}

export default async function LeaderboardPage() {
  const leaderboard = await getLeaderboard()

  const top3 = leaderboard.slice(0, 3)
  const rest = leaderboard.slice(3)

  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16 bg-[#fcf9f2]">
=======
      <header className="border-b border-[#e8e4d9] py-12 lg:py-16 bg-[#fcf9f2]">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px] text-center">
          <div className="inline-flex items-center justify-center p-3 mb-4 bg-[#e6c27a]/20 rounded-full">
            <Trophy size={32} className="text-[#e6c27a]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">ലീഡർബോർഡ്</h1>
          <p className="mt-4 text-[16px] font-medium text-[#4a3d2f]">
            ഏറ്റവും ഉയർന്ന സ്കോർ നേടിയ എഴുത്തുകാർ
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-10 lg:px-[50px]">
        {leaderboard.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dcd8cc] bg-[#fdf6e3] py-24 text-center">
            <Trophy size={48} className="mx-auto mb-4 text-[#e8e4d9]" />
            <p className="text-lg font-semibold text-[#666655]">ഇതുവരെ ലീഡർബോർഡ് ഡേറ്റ ഇല്ല.</p>
            <p className="text-sm text-[#4a3d2f]/60 mt-2">ആർട്ടിക്കിളുകൾക്ക് സ്കോർ ചേർത്തതിനു ശേഷം ഇവിടെ പ്രത്യക്ഷപ്പെടും.</p>
          </div>
        ) : (
          <>
            {/* Top 3 Podium cards */}
            {top3.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-3 mb-10">
                {top3.map((author) => {
                  const style = rankStyles[author.rank] || { bg: 'bg-[#fdf6e3]', text: 'text-[#2c241b]', border: 'border-[#dcd8cc]', icon: <Star size={22} className="text-[#e6c27a]" /> }
                  return (
                    <div key={author.key} className={`rounded-2xl border-2 ${style.border} ${style.bg} p-6 text-center shadow-sm`}>
                      <div className="flex justify-center mb-3">{style.icon}</div>
                      <div className={`text-4xl font-black mb-1 ${style.text}`}>#{author.rank}</div>
                      <h3 className="text-lg font-bold text-[#2c241b] mb-1">{author.display_name}</h3>
                      {author.school && <p className="text-xs text-[#4a3d2f]/70 mb-1">{author.school}</p>}
                      {author.class_name && <p className="text-xs text-[#4a3d2f]/70 mb-3">{author.class_name}</p>}
                      <div className="flex justify-center gap-4 text-sm">
                        <div>
                          <p className="font-black text-2xl text-[#e6c27a]">{author.total_points}</p>
                          <p className="text-xs text-[#4a3d2f]/60">Points</p>
                        </div>
                        <div>
                          <p className="font-black text-2xl text-[#2c241b]">{author.article_count}</p>
                          <p className="text-xs text-[#4a3d2f]/60">Articles</p>
                        </div>
                        <div>
                          <p className="font-black text-2xl text-[#2c241b]">{author.avg_score}</p>
                          <p className="text-xs text-[#4a3d2f]/60">Avg</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Rest of leaderboard as table */}
            {rest.length > 0 && (
              <div className="rounded-xl border border-[#dcd8cc] bg-[#fdf6e3] overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-[#e8e4d9] text-[#2c241b]">
                    <tr>
                      <th className="px-5 py-3 text-left font-bold">Rank</th>
                      <th className="px-5 py-3 text-left font-bold">Name</th>
                      <th className="px-5 py-3 text-left font-bold hidden sm:table-cell">School</th>
                      <th className="px-5 py-3 text-center font-bold">Points</th>
                      <th className="px-5 py-3 text-center font-bold">Articles</th>
                      <th className="px-5 py-3 text-center font-bold hidden sm:table-cell">Avg</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e8e4d9]">
                    {rest.map((author) => (
                      <tr key={author.key} className="hover:bg-[#f5f0e8] transition-colors">
                        <td className="px-5 py-4 font-bold text-[#4a3d2f]">#{author.rank}</td>
                        <td className="px-5 py-4">
                          <p className="font-bold text-[#2c241b]">{author.display_name}</p>
                          {author.class_name && <p className="text-xs text-[#4a3d2f]/60">{author.class_name}</p>}
                        </td>
                        <td className="px-5 py-4 text-[#4a3d2f]/70 hidden sm:table-cell">{author.school || '—'}</td>
                        <td className="px-5 py-4 text-center font-black text-[#e6c27a] text-lg">{author.total_points}</td>
                        <td className="px-5 py-4 text-center font-semibold text-[#2c241b]">{author.article_count}</td>
                        <td className="px-5 py-4 text-center text-[#4a3d2f] hidden sm:table-cell">{author.avg_score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  )
}
