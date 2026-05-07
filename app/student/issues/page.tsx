import Image from 'next/image'
import Link from 'next/link'
import { getPublishedIssues } from '@/lib/queries/issues'

export const metadata = {
  title: 'ലക്കങ്ങൾ | Issues - Sarani',
}

export default async function IssuesPage() {
  const { data: issues } = await getPublishedIssues()

  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-28 pb-12 lg:pt-36 lg:pb-16">
=======
      <header className="border-b border-[#e8e4d9] py-12 lg:py-16">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px]">
          <h1 className="text-4xl md:text-5xl font-black text-[#2c241b]">ലക്കങ്ങൾ</h1>
          <p className="mt-4 text-[16px] font-medium text-[#4a3d2f]">
            സരണി മാസികയുടെ മുൻ ലക്കങ്ങൾ വായിക്കാം.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-12 sm:px-10 lg:px-[50px]">
        {issues && issues.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {issues.map((issue) => (
              <Link
                href={`/issues/${issue.slug}`}
                key={issue.id}
                className="group overflow-hidden rounded-[6px] border border-[#dcd8cc] bg-[#fdf6e3] shadow-[0_6px_17px_rgba(44,36,27,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(44,36,27,0.1)]"
              >
                <div className="relative aspect-[1.52/1] overflow-hidden bg-[#e8e4d9]">
                  {issue.cover_image_url ? (
                    <Image
                      src={issue.cover_image_url}
                      alt={issue.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-3xl font-black text-[#4a3d2f]/20">
                      #{issue.issue_number}
                    </div>
                  )}
                </div>
                <div className="flex min-h-[82px] items-end justify-between gap-4 px-4 pb-4 pt-5">
                  <div>
                    <h3 className="text-[15px] font-bold leading-none text-[#2c241b]">{issue.title}</h3>
                    <p className="mt-4 text-[13px] font-bold leading-none text-[#4a3d2f]">ഇഷ്യൂ {issue.issue_number}</p>
                  </div>
                  <span className="inline-flex h-8 items-center rounded-[5px] border border-[#4a3d2f]/30 px-4 text-[12px] font-bold text-[#2c241b] transition group-hover:border-[#2c241b] group-hover:bg-[#e6c27a]/10">
                    വായിക്കുക
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[8px] border border-dashed border-[#dcd8cc] py-24 text-center">
            <p className="text-[16px] font-semibold text-[#666655]">ഇതുവരെ ലക്കങ്ങൾ പ്രസിദ്ധീകരിച്ചിട്ടില്ല.</p>
          </div>
        )}
      </section>
    </main>
  )
}
