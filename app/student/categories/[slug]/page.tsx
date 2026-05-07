import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getArticlesByCategorySlug } from '@/lib/queries/articles'
import { getSettings } from '@/lib/queries/settings'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const { category } = await getArticlesByCategorySlug(slug)

  if (!category) {
    return { title: 'Category Not Found' }
  }

  return {
    title: `${category.name} - Sarani`,
    description: category.description,
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const [{ category, articles }, settings] = await Promise.all([
    getArticlesByCategorySlug(slug),
    getSettings()
  ])

  if (!category) {
    notFound()
  }

  const hideAuthor = settings.hide_article_author === 'true'

  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16">
=======
      <header className="border-b border-[#e8e4d9] py-12 lg:py-16">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <p className="mb-2 text-[13px] font-bold uppercase tracking-widest text-[#4a3d2f]">
            വിഭാഗം
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">{category.name}</h1>
          {category.description && (
            <p className="mt-4 max-w-2xl text-[16px] font-medium text-[#4a3d2f] leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
        {articles.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map((article) => {
              const formattedDate = article.published_at 
                ? new Date(article.published_at).toLocaleDateString('ml-IN', { year: 'numeric', month: 'long', day: 'numeric' })
                : ''
              
              return (
                <div key={article.id} className="group flex flex-col gap-4">
                  <Link href={`/articles/${article.slug}`} className="relative aspect-[1.6/1] w-full overflow-hidden rounded-[6px] bg-[#e8e4d9] border border-[#dcd8cc]">
                    {article.cover_image_url ? (
                      <Image
                        src={article.cover_image_url}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#4a3d2f]/40">
                        ലേഖനം
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-col flex-1">
                    <Link href={`/articles/${article.slug}`}>
                      <h3 className="text-[18px] font-black leading-[1.3] text-[#2c241b] group-hover:underline mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    {article.excerpt && (
                      <p className="text-[14px] font-medium leading-relaxed text-[#4a3d2f] line-clamp-2 mb-3">
                        {article.excerpt}
                      </p>
                    )}
                    <div className="mt-auto flex flex-col gap-1">
                      {!hideAuthor && (
                        <span className="text-[13px] font-bold text-[#2c241b]">{article.author_name || 'Admin'}</span>
                      )}
                      <span className="text-[12px] font-semibold text-[#666655]">{formattedDate}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="rounded-[8px] border border-dashed border-[#dcd8cc] py-24 text-center">
            <p className="text-[16px] font-semibold text-[#666655]">ഈ വിഭാഗത്തിൽ ഇതുവരെ ലേഖനങ്ങൾ പ്രസിദ്ധീകരിച്ചിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
