import { SearchBar } from '@/components/public/SearchBar'
import { searchArticles } from '@/lib/queries/articles'
import { searchIssues } from '@/lib/queries/issues'
import { ArticleCard } from '@/components/public/ArticleCard'
import { IssueCard } from '@/components/public/IssueCard'
import { BookOpen, Newspaper, Search, Filter } from 'lucide-react'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'തിരച്ചിൽ | Search',
  description: 'സരണി മാഗസിനിലെ ലേഖനങ്ങളും ലക്കങ്ങളും തിരയാം.',
}

type PageProps = {
  searchParams: Promise<{ q?: string; type?: string }>
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q, type = 'all' } = await searchParams
  
  const fetchArticles = q && (type === 'all' || type === 'articles')
  const fetchIssues = q && (type === 'all' || type === 'issues')

  const [articlesResults, issuesResults] = await Promise.all([
    fetchArticles ? searchArticles(q) : Promise.resolve({ data: [] }),
    fetchIssues ? searchIssues(q) : Promise.resolve({ data: [] })
  ])

  const articles = articlesResults.data || []
  const issues = issuesResults.data || []
  const hasResults = articles.length > 0 || issues.length > 0

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:py-20 min-h-[80vh]">
      <div className="mx-auto max-w-3xl text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 mb-6 bg-[#e6c27a]/20 rounded-full text-[#4a3d2f]">
          <Search size={32} strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-[#2c241b] mb-4">അന്വേഷണം</h1>
        <p className="text-lg text-[#4a3d2f] mb-10">
          സരണിയിലെ ലേഖനങ്ങളും ലക്കങ്ങളും തിരയാം.
        </p>
        <div className="max-w-xl mx-auto">
          <SearchBar defaultValue={q} />
        </div>
      </div>

      {q && (
        <div className="mb-12 border-b border-[#e8e4d9]">
          <div className="flex items-center justify-center gap-6 overflow-x-auto pb-4">
            <Link
              href={`/search?q=${encodeURIComponent(q)}&type=all`}
              className={`flex items-center gap-2 pb-2 text-sm font-bold transition-all ${
                type === 'all'
                  ? 'border-b-2 border-[#e6c27a] text-[#2c241b]'
                  : 'text-[#4a3d2f]/60 hover:text-[#2c241b]'
              }`}
            >
              <Filter size={16} />
              എല്ലാം (All)
            </Link>
            <Link
              href={`/search?q=${encodeURIComponent(q)}&type=articles`}
              className={`flex items-center gap-2 pb-2 text-sm font-bold transition-all ${
                type === 'articles'
                  ? 'border-b-2 border-[#e6c27a] text-[#2c241b]'
                  : 'text-[#4a3d2f]/60 hover:text-[#2c241b]'
              }`}
            >
              <Newspaper size={16} />
              ലേഖനങ്ങൾ (Articles)
            </Link>
            <Link
              href={`/search?q=${encodeURIComponent(q)}&type=issues`}
              className={`flex items-center gap-2 pb-2 text-sm font-bold transition-all ${
                type === 'issues'
                  ? 'border-b-2 border-[#e6c27a] text-[#2c241b]'
                  : 'text-[#4a3d2f]/60 hover:text-[#2c241b]'
              }`}
            >
              <BookOpen size={16} />
              ലക്കങ്ങൾ (Issues)
            </Link>
          </div>
        </div>
      )}

      {q && (
        <div className="space-y-16">
          {!hasResults ? (
            <div className="rounded-2xl border border-dashed border-[#dcd8cc] py-24 text-center bg-[#fdf6e3]">
              <div className="text-5xl mb-6">🔍</div>
              <h3 className="text-xl font-bold text-[#2c241b] mb-2">ഫലങ്ങളൊന്നും കണ്ടില്ല</h3>
              <p className="text-[#4a3d2f]/60 italic max-w-md mx-auto">
                "{q}" എന്ന തിരച്ചിലിന് അനുയോജ്യമായ ഫലങ്ങൾ കണ്ടെത്താനായില്ല. ദയവായി മറ്റൊരു പദം ഉപയോഗിച്ച് നോക്കൂ.
              </p>
            </div>
          ) : (
            <>
              {issues.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#e8e4d9]">
                    <BookOpen className="text-[#e6c27a]" size={24} />
                    <h2 className="text-2xl font-black text-[#2c241b]">
                      ലക്കങ്ങൾ ({issues.length})
                    </h2>
                  </div>
                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {issues.map((issue) => (
                      <IssueCard issue={issue} key={issue.id} />
                    ))}
                  </div>
                </section>
              )}

              {articles.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#e8e4d9]">
                    <Newspaper className="text-[#e6c27a]" size={24} />
                    <h2 className="text-2xl font-black text-[#2c241b]">
                      ലേഖനങ്ങൾ ({articles.length})
                    </h2>
                  </div>
                  <div className="grid gap-8 md:grid-cols-3">
                    {articles.map((article) => (
                      <ArticleCard article={article} key={article.id} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {!q && (
        <div className="rounded-2xl border border-[#e8e4d9] bg-[#fdf6e3] p-16 text-center max-w-4xl mx-auto shadow-sm">
          <p className="text-lg text-[#4a3d2f]/70 font-medium">
            സരണി ആർക്കൈവുകളിൽ നിന്ന് തിരയാൻ മുകളിൽ ഒരു കീവേഡ് നൽകുക.
          </p>
        </div>
      )}
    </main>
  )
}

