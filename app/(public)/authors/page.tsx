import Image from 'next/image'
import Link from 'next/link'
import { Users, PenTool } from 'lucide-react'
import { getAuthors } from '@/lib/queries/public'

export const metadata = {
  title: 'എഴുത്തുകാർ | Authors - Sarani',
  description: 'സരണിയിൽ എഴുതുന്ന പ്രതിഭകൾ.',
}

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <main className="min-h-screen pb-24">
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16 bg-[#fdf6e3]">
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <div className="flex items-center gap-3 text-sarani-gold mb-2">
            <Users size={20} />
            <span className="text-sm font-bold uppercase tracking-wider">പങ്കാളികൾ</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">എഴുത്തുകാർ</h1>
          <p className="mt-4 text-[18px] font-medium text-[#4a3d2f] max-w-2xl">
            സരണി മാസികയുടെ താളുകളിൽ തങ്ങളുടെ ചിന്തകളും സർഗ്ഗാത്മകതയും പങ്കുവെച്ച എഴുത്തുകാർ.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
        {authors && authors.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {authors.map((author) => (
              <Link
                key={author.name}
                href={`/articles?author=${encodeURIComponent(author.name)}`}
                className="group flex items-center gap-4 rounded-xl border border-[#dcd8cc] bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-sarani-gold"
              >
                <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-[#f4efe4] bg-[#f4efe4]">
                  {author.imageUrl ? (
                    <Image
                      src={author.imageUrl}
                      alt={author.name}
                      fill
                      sizes="64px"
                      className="object-cover transition duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-sarani-gold/10 text-sarani-gold">
                      <Users size={24} />
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#2c241b] group-hover:text-sarani-gold transition-colors">
                    {author.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1 text-[13px] font-medium text-[#666655]">
                    <PenTool size={14} />
                    <span>ലേഖനങ്ങൾ കാണുക</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[12px] border border-dashed border-[#dcd8cc] py-32 text-center bg-white/50">
            <Users size={48} className="mx-auto text-[#dcd8cc] mb-4" />
            <p className="text-[18px] font-semibold text-[#666655]">എഴുത്തുകാരെ കണ്ടെത്തിയില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
