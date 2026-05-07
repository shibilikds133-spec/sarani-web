import { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, PenTool, Lightbulb, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'ഞങ്ങളെക്കുറിച്ച് | About Us - Sarani',
  description: 'സരണി മലയാളം ഡിജിറ്റൽ മാഗസിനെക്കുറിച്ച് കൂടുതൽ അറിയുക.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen pb-24">
<<<<<<< HEAD
      <header className="border-b border-[#e8e4d9] pt-32 pb-16 lg:pt-40 lg:pb-24 bg-[#fcf9f2]">
=======
      <header className="border-b border-[#e8e4d9] py-16 lg:py-24 bg-[#fcf9f2]">
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        <div className="mx-auto w-full max-w-4xl px-6 text-center sm:px-10">
          <p className="mb-4 text-[14px] font-bold uppercase tracking-widest text-[#e6c27a]">
            ABOUT SARANI
          </p>
          <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-[#2c241b]">
            ചിന്തകൾക്ക് ചിറക് നൽകുന്ന<br/>വിദ്യാർത്ഥികളുടെ സ്വന്തം വേദി
          </h1>
          <p className="text-xl text-[#4a3d2f] max-w-2xl mx-auto leading-relaxed">
            സാഹിത്യം, കല, സംസ്കാരം, സമകാലിക ചിന്തകൾ എന്നിവയെ കോർത്തിണക്കി വിദ്യാർത്ഥികൾക്കായി ഒരുങ്ങുന്ന ഡിജിറ്റൽ മാഗസിൻ.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
        <div className="prose prose-lg md:prose-xl max-w-none prose-stone text-[#2c241b]">
          <p className="lead text-2xl font-medium text-[#4a3d2f] leading-relaxed mb-10">
            ഒരു ഡിജിറ്റൽ ഇടം എന്നതിലുപരി, സർഗ്ഗാത്മകതയുടെയും സ്വതന്ത്ര ചിന്തയുടെയും ഒരു തുറന്ന വേദിയാവുകയാണ് സരണിയുടെ ലക്ഷ്യം. പുതിയ എഴുത്തുകാർക്ക് വളരാനും, വായനക്കാർക്ക് മികച്ച സൃഷ്ടികൾ ആസ്വദിക്കാനും ഈ പ്ലാറ്റ്ഫോം സഹായിക്കും.
          </p>

          <h2 className="text-3xl font-black text-[#2c241b] mt-16 mb-8">ഞങ്ങളുടെ ലക്ഷ്യങ്ങൾ</h2>
          
          <div className="grid gap-8 sm:grid-cols-2 my-12">
            <div className="bg-[#fdf6e3] p-8 rounded-2xl border border-[#dcd8cc]">
              <div className="w-12 h-12 bg-[#e6c27a]/20 rounded-full flex items-center justify-center mb-6 text-[#2c241b]">
                <PenTool size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 mt-0">പുതിയ എഴുത്തുകാരെ കണ്ടെത്തൽ</h3>
              <p className="text-[#4a3d2f] text-base m-0">
                സാഹിത്യ അഭിരുചിയുള്ള വിദ്യാർത്ഥികൾക്ക് അവരുടെ സൃഷ്ടികൾ പ്രസിദ്ധീകരിക്കാൻ ഒരു മികച്ച വേദി ഒരുക്കുക.
              </p>
            </div>
            
            <div className="bg-[#fdf6e3] p-8 rounded-2xl border border-[#dcd8cc]">
              <div className="w-12 h-12 bg-[#e6c27a]/20 rounded-full flex items-center justify-center mb-6 text-[#2c241b]">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 mt-0">വായനാശീലം വളർത്തൽ</h3>
              <p className="text-[#4a3d2f] text-base m-0">
                ഗുണനിലവാരമുള്ള വായനാനുഭവം നൽകിക്കൊണ്ട് ഡിജിറ്റൽ യുഗത്തിൽ മലയാള വായനയെ പ്രോത്സാഹിപ്പിക്കുക.
              </p>
            </div>
            
            <div className="bg-[#fdf6e3] p-8 rounded-2xl border border-[#dcd8cc]">
              <div className="w-12 h-12 bg-[#e6c27a]/20 rounded-full flex items-center justify-center mb-6 text-[#2c241b]">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 mt-0">ചിന്തകളുടെ വിനിമയം</h3>
              <p className="text-[#4a3d2f] text-base m-0">
                സമകാലിക വിഷയങ്ങളിൽ ക്രിയാത്മകമായ ചർച്ചകൾക്കും അഭിപ്രായ രൂപീകരണത്തിനും അവസരമൊരുക്കുക.
              </p>
            </div>
            
            <div className="bg-[#fdf6e3] p-8 rounded-2xl border border-[#dcd8cc]">
              <div className="w-12 h-12 bg-[#e6c27a]/20 rounded-full flex items-center justify-center mb-6 text-[#2c241b]">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 mt-0">ഒരു കമ്മ്യൂണിറ്റി രൂപീകരിക്കൽ</h3>
              <p className="text-[#4a3d2f] text-base m-0">
                എഴുത്തുകാരും വായനക്കാരും അടങ്ങുന്ന സജീവമായ ഒരു സാഹിത്യ കൂട്ടായ്മ വാർത്തെടുക്കുക.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-black text-[#2c241b] mt-16 mb-6">എന്താണ് സരണി?</h2>
          <p>
            മലയാള സാഹിത്യത്തിന് പുതിയൊരു മുഖം നൽകാൻ വിദ്യാർത്ഥികൾ മുൻകൈയെടുത്ത് നടത്തുന്ന ഒരു സംരംഭമാണ് സരണി. 
            കഥകൾ, കവിതകൾ, ലേഖനങ്ങൾ, യാത്രാവിവരണങ്ങൾ, നിരൂപണങ്ങൾ തുടങ്ങി വിവിധ സാഹിത്യ രൂപങ്ങൾക്ക് ഇവിടെ ഇടമുണ്ട്.
          </p>
          <p>
            ഓരോ ലക്കവും വ്യത്യസ്തമായ പ്രമേയങ്ങളെ അടിസ്ഥാനമാക്കിയാണ് പുറത്തിറങ്ങുന്നത്. ഡിജിറ്റൽ വായനയുടെ എല്ലാ സാധ്യതകളും 
            ഉപയോഗപ്പെടുത്തിക്കൊണ്ട്, വായനക്കാർക്ക് ഏറ്റവും മികച്ച അനുഭവം നൽകാൻ ഞങ്ങൾ എപ്പോഴും ശ്രമിക്കുന്നു.
          </p>

          <div className="mt-16 bg-[#e8e4d9] rounded-2xl p-10 text-center">
            <h3 className="text-2xl font-bold text-[#2c241b] mb-4 mt-0">സരണിയോടൊപ്പം ചേരുക</h3>
            <p className="text-[#4a3d2f] mb-8 mt-0">
              നിങ്ങളുടെ സൃഷ്ടികൾ സരണിയിൽ പ്രസിദ്ധീകരിക്കാൻ താല്പര്യമുണ്ടോ? 
              ഞങ്ങളുമായി ബന്ധപ്പെടുക.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/issues" 
                className="inline-flex h-12 items-center justify-center rounded-[5px] bg-[#2c241b] px-8 text-[15px] font-bold text-white transition hover:bg-[#1a1510]"
              >
                ലക്കങ്ങൾ വായിക്കുക
              </Link>
              <Link 
                href="/articles" 
                className="inline-flex h-12 items-center justify-center rounded-[5px] border border-[#2c241b] bg-transparent px-8 text-[15px] font-bold text-[#2c241b] transition hover:bg-[#2c241b] hover:text-white"
              >
                ലേഖനങ്ങൾ വായിക്കുക
              </Link>
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}
