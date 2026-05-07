import { createAdminClient } from '@/lib/supabase/admin'
import { updateSettings } from '@/lib/actions/settings.actions'
<<<<<<< HEAD
import { Settings as SettingsIcon, Globe, Share2, Mail, ImagePlus } from 'lucide-react'
import { SettingsSaveButton } from '@/components/admin/SettingsSaveButton'
import { ResponsiveHeroUploader } from '@/components/admin/ResponsiveHeroUploader'
import { HeroPromptManager } from '@/components/admin/HeroPromptManager'
import Image from 'next/image'
=======
import { Settings as SettingsIcon, Save, Globe, Share2, Mail, ImagePlus } from 'lucide-react'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

async function getSettingsMap() {
  const supabase = createAdminClient()
  const { data } = await supabase.from('settings').select('*')
  
  const map: Record<string, string> = {}
  data?.forEach((s) => {
    map[s.key] = s.value
  })
  return map
}

export default async function AdminSettingsPage() {
  const settings = await getSettingsMap()

  return (
    <main className="py-8 max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Configuration</p>
        <h1 className="mt-2 text-3xl font-semibold text-sarani-ink flex items-center gap-3">
          <SettingsIcon size={32} />
          Site Settings
        </h1>
      </div>

      <form action={updateSettings} className="space-y-8">
        <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-sarani-ink font-semibold border-b border-slate-100 pb-4">
            <Globe size={20} className="text-slate-400" />
            <h2>General Identity</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Site Name
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.site_name || 'Sarani'}
                name="site_name"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Site Logo URL
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.site_logo_url || ''}
                name="site_logo_url"
                type="url"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 md:col-span-2">
              Homepage Title (SEO)
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.homepage_title || 'Sarani Online Portal'}
                name="homepage_title"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 md:col-span-2">
              Homepage Description (SEO)
              <textarea
                className="mt-2 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.homepage_description || ''}
                name="homepage_description"
              />
            </label>
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-sarani-ink font-semibold border-b border-slate-100 pb-4">
            <Globe size={20} className="text-slate-400" />
            <h2>Homepage Hero</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">

            <label className="block text-sm font-medium text-slate-700">
              Hero Title
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.home_hero_title || 'സരണി'}
                name="home_hero_title"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 md:col-span-2">
              Hero Description
              <textarea
                className="mt-2 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={
                  settings.home_hero_description ||
                  'ചിന്തകൾക്ക് ചിറക് നൽകുന്ന വിദ്യാർത്ഥികളുടെ സ്വന്തം വേദി.\nലേഖനങ്ങൾ, കഥകൾ, സംസ്കാരം, വിമർശനം, സമകാലിക ചിന്ത.'
                }
                name="home_hero_description"
              />
            </label>
<<<<<<< HEAD
            <ResponsiveHeroUploader
              mobileUrl={settings.hero_image_mobile || ''}
              tabletUrl={settings.hero_image_tablet || ''}
              desktopUrl={settings.hero_image_desktop || settings.home_hero_image_url || '/sarani/hero-scene.png'}
            />
=======
            <div className="md:col-span-2">
              <input
                key={settings.home_hero_image_url || 'hero-hidden'}
                name="home_hero_image_url"
                type="hidden"
                defaultValue={settings.home_hero_image_url || '/sarani/hero-scene.png'}
              />
              <label className="block text-sm font-medium text-slate-700">Hero Image</label>
              <div className="mt-2 grid gap-4 rounded-md border border-slate-200 bg-slate-50 p-4 md:grid-cols-[220px_minmax(0,1fr)]">
                <div className="aspect-[1.6/1] overflow-hidden rounded-md border border-slate-200 bg-white">
                  {settings.home_hero_image_url ? (
                    <img
                      src={settings.home_hero_image_url}
                      alt="Hero preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <ImagePlus size={34} />
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center">
                  <input
                    accept="image/*"
                    className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-md file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200"
                    name="home_hero_image_file"
                    type="file"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Supabase Storage bucket: editor-images. Recommended size: 1600x700 or wider.
                    Choose a file and click Save All Settings.
                  </p>
                </div>
              </div>
            </div>
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
            <label className="block text-sm font-medium text-slate-700 md:col-span-2">
              Hero Image Alt Text
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.home_hero_image_alt || 'സരണി മാസികയുടെ പുതിയ ലക്കം'}
                name="home_hero_image_alt"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Primary Button Text
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.home_hero_primary_text || 'ലേറ്റസ്റ്റ് ലേഖനങ്ങൾ വായിക്കൂ'}
                name="home_hero_primary_text"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Primary Button Link
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.home_hero_primary_href || '/articles'}
                name="home_hero_primary_href"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Secondary Button Text
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.home_hero_secondary_text || 'PDF പതിപ്പ് ഡൗൺലോഡ് ചെയ്യുക'}
                name="home_hero_secondary_text"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Secondary Button Link
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.home_hero_secondary_href || '/issues'}
                name="home_hero_secondary_href"
              />
            </label>
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-sarani-ink font-semibold border-b border-slate-100 pb-4">
            <Share2 size={20} className="text-slate-400" />
            <h2>Social Links</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Facebook URL
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.social_facebook || ''}
                name="social_facebook"
                type="url"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Instagram URL
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.social_instagram || ''}
                name="social_instagram"
                type="url"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              YouTube URL
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.social_youtube || ''}
                name="social_youtube"
                type="url"
              />
            </label>
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-sarani-ink font-semibold border-b border-slate-100 pb-4">
            <Mail size={20} className="text-slate-400" />
            <h2>Contact Information</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Contact Email
              <input
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.contact_email || ''}
                name="contact_email"
                type="email"
              />
            </label>
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-sarani-ink font-semibold border-b border-slate-100 pb-4">
            <SettingsIcon size={20} className="text-slate-400" />
            <h2>Article Display Options</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Display Author Name
              <select
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.hide_article_author === 'true' ? 'true' : 'false'}
                name="hide_article_author"
              >
                <option value="false">Show Author</option>
                <option value="true">Hide Author</option>
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Display Category
              <select
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
                defaultValue={settings.hide_article_category === 'true' ? 'true' : 'false'}
                name="hide_article_category"
              >
                <option value="false">Show Category</option>
                <option value="true">Hide Category</option>
              </select>
            </label>
          </div>
        </section>

        <div className="flex items-center justify-end border-t border-slate-100 pt-6">
<<<<<<< HEAD
          <SettingsSaveButton />
        </div>
      </form>

      {/* ── Hero Prompt Manager (standalone, outside the main settings form) ── */}
      <HeroPromptManager
        initialDesktop={settings.hero_prompt_desktop ?? ''}
        initialTablet={settings.hero_prompt_tablet ?? ''}
        initialMobile={settings.hero_prompt_mobile ?? ''}
      />
=======
          <button 
            className="rounded-md bg-sarani-leaf px-8 py-3 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors shadow-md flex items-center gap-2" 
            type="submit"
          >
            <Save size={18} />
            Save All Settings
          </button>
        </div>
      </form>
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
    </main>
  )
}
