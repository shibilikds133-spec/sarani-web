import { Header } from '@/components/public/Header'
import { Footer } from '@/components/public/Footer'
import { getSettings } from '@/lib/queries/settings'

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  const hideAuthor = settings.hide_article_author === 'true'
  const hideCategory = settings.hide_article_category === 'true'

  return (
    <div className="min-h-screen bg-[#fdf6e3] text-[#2c241b] font-sans">
      <Header siteName="സരണി" hideAuthor={hideAuthor} hideCategory={hideCategory} />
      {children}
      <Footer siteName="സരണി" />
    </div>
  )
}
