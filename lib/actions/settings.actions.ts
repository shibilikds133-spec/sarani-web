'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { ensureAdmin } from '@/lib/utils/auth'

const maxHeroImageSize = 8 * 1024 * 1024

export async function updateSettings(formData: FormData) {
  const { supabase } = await ensureAdmin()
  const devices = ['mobile', 'tablet', 'desktop']

  for (const device of devices) {
    const fileKey = `hero_image_${device}_file`
    const urlKey = `hero_image_${device}`
    const file = formData.get(fileKey) as File | null

    if (file && file.size > 0) {
      if (!file.type.startsWith('image/')) {
        throw new Error(`${device} hero image must be an image file`)
      }

      if (file.size > maxHeroImageSize) {
        throw new Error(`${device} hero image must be smaller than 8 MB`)
      }

      const ext = file.name.split('.').pop() || 'png'
      const fileName = `hero-images/home-${device}-${Date.now()}-${crypto.randomUUID()}.${ext}`

      const fileBuffer = await file.arrayBuffer()
      const { error: storageError } = await supabase.storage
        .from('editor-images')
        .upload(fileName, fileBuffer, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type,
        })

      if (storageError) {
        throw new Error(storageError.message)
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from('editor-images').getPublicUrl(fileName)

      const { error: mediaError } = await supabase.from('media').insert({
        bucket: 'editor-images',
        file_path: fileName,
        public_url: publicUrl,
        file_name: file.name,
        file_size: file.size,
        mime_type: file.type,
      })

      if (mediaError) {
        await supabase.storage.from('editor-images').remove([fileName])
        throw new Error(mediaError.message)
      }

      formData.set(urlKey, publicUrl)
      // Also update the legacy key if it's desktop for backwards compatibility
      if (device === 'desktop') {
        formData.set('home_hero_image_url', publicUrl)
      }
    }
  }

  const entries = Array.from(formData.entries())
  const settingsToUpsert = entries
    .filter(([key]) => !key.startsWith('$') && key !== 'action' && !key.endsWith('_file') && key !== 'home_hero_image_file')
    .map(([key, value]) => ({
      key,
      value: value as string,
    }))

  if (settingsToUpsert.length === 0) return

  const { error } = await supabase
    .from('settings')
    .upsert(settingsToUpsert, { onConflict: 'key' })

  if (error) {
    throw new Error(error.message)
  }

  revalidateTag('settings')
  revalidatePath('/admin/settings')
  revalidatePath('/')
  revalidatePath('/admin/media')
}
