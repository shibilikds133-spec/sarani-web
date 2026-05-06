'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/public/Header'
import { Footer } from '@/components/public/Footer'
import { AlertTriangle } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-[#fdf6e3] text-[#2c241b] font-sans flex flex-col">
      <Header siteName="സരണി" />
      
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full bg-[#f4efe4] p-6 text-[#d97757]">
          <AlertTriangle size={64} strokeWidth={1.5} />
        </div>
        
        <p className="text-lg font-bold uppercase tracking-widest text-[#d97757]">Error 500</p>
        <h1 className="mt-4 text-5xl md:text-6xl font-black leading-tight text-[#2c241b]">
          എന്തോ കുഴപ്പം സംഭവിച്ചു!
        </h1>
        <p className="mt-6 max-w-md text-lg text-[#4a3d2f] font-medium leading-relaxed">
          ഞങ്ങളുടെ സെർവറിൽ ഒരു അപ്രതീക്ഷിത പിശക് സംഭവിച്ചു. ദയവായി വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ ഹോം പേജിലേക്ക് മടങ്ങുക.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-[5px] bg-[#e6c27a] px-8 text-[15px] font-bold text-[#2c241b] shadow-sm transition hover:bg-[#d8b56d]"
          >
            വീണ്ടും ശ്രമിക്കുക
          </button>
          <Link 
            href="/" 
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-[5px] border border-[#dcd8cc] bg-transparent px-8 text-[15px] font-bold text-[#2c241b] transition hover:bg-[#f4efe4]"
          >
            ഹോം പേജിലേക്ക്
          </Link>
        </div>
      </main>

      <Footer siteName="സരണി" />
    </div>
  )
}
