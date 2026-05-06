import Link from 'next/link'
import { Header } from '@/components/public/Header'
import { Footer } from '@/components/public/Footer'
import { AlertCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fdf6e3] text-[#2c241b] font-sans flex flex-col">
      <Header siteName="സരണി" />
      
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full bg-[#e8e4d9] p-6 text-[#4a3d2f]">
          <AlertCircle size={64} strokeWidth={1.5} />
        </div>
        
        <p className="text-lg font-bold uppercase tracking-widest text-[#a68a56]">Error 404</p>
        <h1 className="mt-4 text-5xl md:text-6xl font-black leading-tight text-[#2c241b]">
          പേജ് കണ്ടെത്താനായില്ല
        </h1>
        <p className="mt-6 max-w-md text-lg text-[#4a3d2f] font-medium leading-relaxed">
          നിങ്ങൾ തിരയുന്ന പേജ് നിലവിലില്ല അല്ലെങ്കിൽ മാറ്റപ്പെട്ടിട്ടുണ്ടാകാം. ദയവായി ഹോം പേജിലേക്ക് മടങ്ങുക.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link 
            href="/" 
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-[5px] bg-[#e6c27a] px-8 text-[15px] font-bold text-[#2c241b] shadow-sm transition hover:bg-[#d8b56d]"
          >
            ഹോം പേജിലേക്ക്
          </Link>
          <Link 
            href="/search" 
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-[5px] border border-[#dcd8cc] bg-transparent px-8 text-[15px] font-bold text-[#2c241b] transition hover:bg-[#f4efe4]"
          >
            തിരയുക
          </Link>
        </div>
      </main>

      <Footer siteName="സരണി" />
    </div>
  )
}
