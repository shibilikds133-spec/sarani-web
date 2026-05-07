import { Metadata } from 'next'
import Image from 'next/image'
import { getAuthors } from '@/lib/queries/public'
import { Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'എഴുത്തുകാർ | Authors - Sarani',
  description: 'സരണി മാഗസിനിൽ എഴുതുന്ന എഴുത്തുകാരെ പരിചയപ്പെടാം.',
}

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16">
=======
      <header className="border-b border-[#e8e4d9] py-12 lg:py-16">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">എഴുത്തുകാർ</h1>
          <p className="mt-4 text-[16px] font-medium text-[#4a3d2f]">
            സരണി മാഗസിനിൽ എഴുതുന്ന എഴുത്തുകാരെ പരിചയപ്പെടാം.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
        {authors && authors.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {authors.map((author, index) => (
              <div 
                key={`${author.name}-${index}`}
                className="group flex flex-col items-center justify-center p-8 rounded-2xl border border-[#dcd8cc] bg-[#fdf6e3] shadow-sm transition hover:-translate-y-1 hover:shadow-md text-center"
              >
                <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-[#e8e4d9] bg-[#e8e4d9]">
                  {author.imageUrl ? (
                    <Image
                      src={author.imageUrl}
                      alt={author.name}
                      fill
                      sizes="96px"
                      className="object-cover transition duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#e8e4d9] text-[#4a3d2f]/40">
                      <Users size={32} />
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-[#2c241b]">
                  {author.name}
                </h3>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dcd8cc] bg-[#fdf6e3] py-24 text-center">
            <p className="text-[16px] font-semibold text-[#666655]">ഇതുവരെ എഴുത്തുകാരെ ചേർത്തിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
