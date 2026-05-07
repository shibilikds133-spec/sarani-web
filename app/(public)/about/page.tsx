import Image from 'next/image'
import { Info, Target, Heart, ShieldCheck } from 'lucide-react'

export const metadata = {
  title: 'സരണിയെക്കുറിച്ച് | About - Sarani',
  description: 'വിദ്യാർത്ഥികളുടെ ചിന്തകൾക്ക് ചിറക് നൽകുന്ന സരണി മാസികയെക്കുറിച്ച്.',
}

const features = [
  {
    icon: Target,
    title: 'ലക്ഷ്യം',
    description: 'വിദ്യാർത്ഥികളുടെ സർഗ്ഗാത്മകവും ബൗദ്ധികവുമായ കഴിവുകളെ പരിപോഷിപ്പിക്കുക, അവരുടെ സ്വതന്ത്ര ചിന്തകൾക്ക് ഒരു വേദി ഒരുക്കുക.',
  },
  {
    icon: Heart,
    title: 'സംസ്കാരം',
    description: 'ഭാഷയെയും സാഹിത്യത്തെയും സ്നേഹിക്കുന്ന ഒരു തലമുറയെ വാർത്തെടുക്കുക, മാനവിക മൂല്യങ്ങളിൽ അധിഷ്ഠിതമായ വായനാനുഭവം നൽകുക.',
  },
  {
    icon: ShieldCheck,
    title: 'ഗുണനിലവാരം',
    description: 'വിഷയങ്ങളിലെ വൈവിധ്യവും ആഴവും ഉറപ്പാക്കിക്കൊണ്ട് മികച്ച വായനാനുഭവം നൽകുന്നതിനായുള്ള നിരന്തരമായ പരിശ്രമം.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen pb-24 bg-[#fdf6e3]">
      <header className="border-b border-[#e8e4d9] pt-32 pb-16 lg:pt-40 lg:pb-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
           <div className="suparna-bold text-[300px] absolute -bottom-20 -right-20 pointer-events-none select-none">kcWn</div>
        </div>
        
        <div className="mx-auto w-full max-w-[1672px] px-6 sm:px-10 lg:px-[50px] relative z-10">
          <div className="flex items-center gap-3 text-sarani-gold mb-4">
            <Info size={24} />
            <span className="text-sm font-bold uppercase tracking-widest">ഞങ്ങളെക്കുറിച്ച്</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-[#2c241b] max-w-4xl leading-[1.1]">
            ചിന്തകൾക്ക് ചിറക് നൽകുന്ന <span className="text-sarani-gold">സരണി</span>
          </h1>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1672px] px-6 py-16 sm:px-10 lg:px-[50px]">
        <div className="grid gap-16 lg:grid-cols-[1fr_450px]">
          <div className="space-y-8">
            <div className="prose prose-lg text-[#4a3d2f] max-w-none">
              <p className="text-[20px] font-medium leading-relaxed">
                വിദ്യാർത്ഥികളുടെയും യുവജനങ്ങളുടെയും സ്വതന്ത്ര ചിന്തകൾക്കും സർഗ്ഗാത്മകമായ ആവിഷ്കാരങ്ങൾക്കുമായി നിലകൊള്ളുന്ന ഒരു ഡിജിറ്റൽ ഇടമാണ് സരണി. 
                കാലാതീതമായ മൂല്യങ്ങളും സമകാലികമായ ചിന്തകളും സമ്മേളിക്കുന്ന ഈ വേദി, വായനയെയും എഴുത്തിനെയും ഒരു സംസ്കാരമായി മാറ്റിയെടുക്കാൻ ആഗ്രഹിക്കുന്നു.
              </p>
              
              <div className="h-px bg-[#e8e4d9] my-10" />
              
              <h2 className="text-3xl font-black text-[#2c241b] mb-6">ഞങ്ങളുടെ യാത്ര</h2>
              <p className="text-[17px] leading-[1.8]">
                അച്ചടി മാസികയായി തുടങ്ങിയ സരണിയുടെ ഈ ഡിജിറ്റൽ പരിവർത്തനം കൂടുതൽ വായനക്കാരിലേക്ക് എത്താനും പുതിയ തലമുറയ്ക്ക് അനുയോജ്യമായ രീതിയിൽ 
                വിവരങ്ങൾ പങ്കുവെക്കാനുമുള്ള ഒരു ശ്രമമാണ്. ലോകത്തിന്റെ ഏത് കോണിലിരുന്നും സരണിയിലെ ലേഖനങ്ങളും കഥകളും കവിതകളും ഇപ്പോൾ വായനക്കാർക്ക് ലഭ്യമാണ്.
              </p>
              <p className="mt-6 text-[17px] leading-[1.8]">
                കേവലം ഒരു മാധ്യമം എന്നതിലുപരി, വായനക്കാരും എഴുത്തുകാരും തമ്മിലുള്ള ഒരു പാലമായി സരണി പ്രവർത്തിക്കുന്നു. 
                വിമർശനാത്മകമായ ചിന്തകളെയും വ്യത്യസ്തമായ അഭിപ്രായങ്ങളെയും ഞങ്ങൾ എന്നും സ്വാഗതം ചെയ്യുന്നു.
              </p>
            </div>

            <div className="grid gap-8 mt-16 sm:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="bg-white p-8 rounded-2xl shadow-sm border border-[#dcd8cc] hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-sarani-gold/10 rounded-xl flex items-center justify-center text-sarani-gold mb-6">
                    <feature.icon size={26} />
                  </div>
                  <h3 className="text-[19px] font-black text-[#2c241b] mb-3">{feature.title}</h3>
                  <p className="text-[14px] font-medium leading-relaxed text-[#4a3d2f]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-8">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              <Image 
                src="/sarani/hero-scene.png" 
                alt="Sarani Atmosphere" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="text-sarani-gold font-bold text-sm uppercase tracking-widest mb-2">ഡിജിറ്റൽ പതിപ്പ്</p>
                  <h3 className="text-2xl font-black leading-tight">സരണിയുടെ പുതിയ ലക്കങ്ങൾ ഇപ്പോൾ വായിക്കാം.</h3>
                </div>
              </div>
            </div>

            <div className="bg-[#2c241b] text-white p-10 rounded-2xl">
              <h3 className="text-2xl font-black mb-4 text-sarani-gold">സന്ദർശിക്കൂ</h3>
              <p className="text-slate-300 leading-relaxed text-sm mb-6">
                ഞങ്ങളുടെ ഓഫീസ് സന്ദർശിക്കാനോ കൂടുതൽ വിവരങ്ങൾ അറിയാനോ താഴെ പറയുന്ന വിലാസത്തിൽ ബന്ധപ്പെടാം.
              </p>
              <div className="space-y-4 text-sm font-medium">
                <div className="flex gap-3">
                  <span className="text-sarani-gold">Email:</span>
                  <span>contact@sarani.org</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-sarani-gold">Social:</span>
                  <div className="flex gap-4 underline">
                    <span>Facebook</span>
                    <span>Instagram</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
