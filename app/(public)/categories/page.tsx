import Link from 'next/link'
import { Tag, ArrowRight } from 'lucide-react'
import { getCategoriesWithCounts } from '@/lib/queries/category'

export const metadata = {
  title: 'വിഭാഗങ്ങൾ | Categories - Sarani',
  description: 'വിഷയാടിസ്ഥാനത്തിൽ ലേഖനങ്ങൾ തിരഞ്ഞെടുക്കുക.',
}

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCounts()

  return (
    <main className="min-h-screen pb-24">
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16 bg-[#fdf6e3]">
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <div className="flex items-center gap-3 text-sarani-gold mb-2">
            <Tag size={20} />
            <span className="text-sm font-bold uppercase tracking-wider">വിഷയങ്ങൾ</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">വിഭാഗങ്ങൾ</h1>
          <p className="mt-4 text-[18px] font-medium text-[#4a3d2f] max-w-2xl">
            വിവിധ വിഷയങ്ങളിലായി പ്രസിദ്ധീകരിച്ച ലേഖനങ്ങൾ ഇവിടെ കാണാം.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
        {categories && categories.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#dcd8cc] bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-sarani-gold"
              >
                <div 
                  className="absolute top-0 left-0 w-full h-1.5" 
                  style={{ backgroundColor: category.color || '#e6c27a' }} 
                />
                
                <div>
                  <h3 className="text-[20px] font-black text-[#2c241b] group-hover:text-sarani-gold transition-colors">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="mt-3 text-[14px] font-medium leading-relaxed text-[#4a3d2f] line-clamp-2">
                      {category.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[13px] font-bold text-[#666655] bg-[#f4efe4] px-2.5 py-1 rounded-md">
                    {category.articleCount} ലേഖനങ്ങൾ
                  </span>
                  <div className="flex items-center gap-1 text-[13px] font-bold text-sarani-gold opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
                    കാണുക <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[12px] border border-dashed border-[#dcd8cc] py-32 text-center bg-white/50">
            <Tag size={48} className="mx-auto text-[#dcd8cc] mb-4" />
            <p className="text-[18px] font-semibold text-[#666655]">വിഭാഗങ്ങളൊന്നും കണ്ടെത്തിയില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
