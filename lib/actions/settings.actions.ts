'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { ensureAdmin } from '@/lib/utils/auth'

const maxHeroImageSize = 8 * 1024 * 1024

export async function updateSettings(formData: FormData) {
  const { supabase } = await ensureAdmin()
  const heroImageFile = formData.get('home_hero_image_file') as File | null
  let heroImageUrl = formData.get('home_hero_image_url') as string | null

  if (heroImageFile && heroImageFile.size > 0) {
    if (!heroImageFile.type.startsWith('image/')) {
      throw new Error('Hero image must be an image file')
    }

    if (heroImageFile.size > maxHeroImageSize) {
      throw new Error('Hero image must be smaller than 8 MB')
    }

    const ext = heroImageFile.name.split('.').pop() || 'png'
    const fileName = `homepage-hero/${Date.now()}-${crypto.randomUUID()}.${ext}`

    const fileBuffer = await heroImageFile.arrayBuffer()
    const { error: storageError } = await supabase.storage
      .from('editor-images')
      .upload(fileName, fileBuffer, {
        cacheControl: '3600',
        upsert: false,
        contentType: heroImageFile.type,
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
      file_name: heroImageFile.name,
      file_size: heroImageFile.size,
      mime_type: heroImageFile.type,
    })

    if (mediaError) {
      await supabase.storage.from('editor-images').remove([fileName])
      throw new Error(mediaError.message)
    }

    heroImageUrl = publicUrl
    formData.set('home_hero_image_url', publicUrl)
  }

  const entries = Array.from(formData.entries())
  const settingsToUpsert = entries
    .filter(([key]) => !key.startsWith('$') && key !== 'action' && key !== 'home_hero_image_file')
    .map(([key, value]) => ({
      key,
      value: key === 'home_hero_image_url' ? (heroImageUrl ?? '') : (value as string),
    }))

  if (settingsToUpsert.length === 0) return

  const { error } = await supabase
    .from('settings')
    .upsert(settingsToUpsert, { onConflict: 'key' })

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/admin/settings')
  revalidatePath('/')
  revalidatePath('/admin/media')
}
