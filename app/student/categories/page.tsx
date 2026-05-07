import { Metadata } from 'next'
import Link from 'next/link'
import { getCategories } from '@/lib/queries/categories'
import { FolderOpen } from 'lucide-react'

export const metadata: Metadata = {
  title: 'വിഭാഗങ്ങൾ | Categories - Sarani',
  description: 'സരണി മാഗസിനിലെ വിവിധ ലേഖന വിഭാഗങ്ങൾ.',
}

export default async function CategoriesPage() {
  const { data: categories } = await getCategories()

  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16">
=======
      <header className="border-b border-[#e8e4d9] py-12 lg:py-16">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">വിഭാഗങ്ങൾ</h1>
          <p className="mt-4 text-[16px] font-medium text-[#4a3d2f]">
            സരണി മാഗസിനിലെ വിവിധ ലേഖന വിഭാഗങ്ങൾ.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
        {categories && categories.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((category) => (
              <Link 
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group flex flex-col p-6 rounded-xl border border-[#dcd8cc] bg-[#fdf6e3] shadow-sm transition hover:-translate-y-1 hover:shadow-md hover:border-[#e6c27a]"
              >
                <div className="w-12 h-12 bg-[#e6c27a]/20 rounded-lg flex items-center justify-center mb-4 text-[#2c241b] group-hover:bg-[#e6c27a] group-hover:text-white transition-colors">
                  <FolderOpen size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#2c241b] mb-2">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="text-sm text-[#4a3d2f] line-clamp-2">
                    {category.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dcd8cc] bg-[#fdf6e3] py-24 text-center">
            <p className="text-[16px] font-semibold text-[#666655]">ഇതുവരെ വിഭാഗങ്ങൾ ചേർത്തിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
