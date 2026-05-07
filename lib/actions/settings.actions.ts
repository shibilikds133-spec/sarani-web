'use server'

<<<<<<< HEAD
import { revalidatePath, revalidateTag } from 'next/cache'
=======
import { revalidatePath } from 'next/cache'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
import { createAdminClient } from '@/lib/supabase/admin'
import { ensureAdmin } from '@/lib/utils/auth'

const maxHeroImageSize = 8 * 1024 * 1024

export async function updateSettings(formData: FormData) {
  const { supabase } = await ensureAdmin()
<<<<<<< HEAD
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
=======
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
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  }

  const entries = Array.from(formData.entries())
  const settingsToUpsert = entries
<<<<<<< HEAD
    .filter(([key]) => !key.startsWith('$') && key !== 'action' && !key.endsWith('_file') && key !== 'home_hero_image_file')
    .map(([key, value]) => ({
      key,
      value: value as string,
=======
    .filter(([key]) => !key.startsWith('$') && key !== 'action' && key !== 'home_hero_image_file')
    .map(([key, value]) => ({
      key,
      value: key === 'home_hero_image_url' ? (heroImageUrl ?? '') : (value as string),
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
    }))

  if (settingsToUpsert.length === 0) return

  const { error } = await supabase
    .from('settings')
    .upsert(settingsToUpsert, { onConflict: 'key' })

  if (error) {
    throw new Error(error.message)
  }

<<<<<<< HEAD
  revalidateTag('settings')
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
  revalidatePath('/admin/settings')
  revalidatePath('/')
  revalidatePath('/admin/media')
}
