'use server'

import { createAdminClient } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import { ensureAdmin } from '@/lib/utils/auth'

type PublicImageBucket = 'issue-covers' | 'article-covers' | 'editor-images' | 'author-avatars'
const maxImageSize = 8 * 1024 * 1024

export async function uploadMedia(formData: FormData) {
  const { supabase } = await ensureAdmin()

  const file = formData.get('file') as File
  const bucket = (formData.get('bucket') as PublicImageBucket) || 'editor-images'

  if (!file) {
    return { error: 'No file provided' }
  }

  if (!file.type.startsWith('image/')) {
    return { error: 'Only image files are allowed' }
  }

  if (file.size > maxImageSize) {
    return { error: 'Image must be smaller than 8 MB' }
  }

  const ext = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

  // 1. Upload to Storage
  const fileBuffer = await file.arrayBuffer()
  const { error: storageError } = await supabase.storage.from(bucket).upload(fileName, fileBuffer, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type,
  })

  if (storageError) {
    return { error: storageError.message }
  }

  // 2. Get Public URL
  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(fileName)

  // 3. Insert into Media table
  const { error: dbError } = await supabase.from('media').insert({
    bucket,
    file_path: fileName,
    public_url: publicUrl,
    file_name: file.name,
    file_size: file.size,
    mime_type: file.type,
  })

  if (dbError) {
    // Cleanup storage if DB insert fails
    await supabase.storage.from(bucket).remove([fileName])
    return { error: dbError.message }
  }

  revalidatePath('/admin/media')
  return { url: publicUrl, success: true }
}

export async function deleteMedia(id: string) {
  const { supabase } = await ensureAdmin()

  // 1. Get media info
  const { data: media, error: fetchError } = await supabase
    .from('media')
    .select('*')
    .eq('id', id)
    .single()

  if (fetchError || !media) {
    return { error: fetchError?.message || 'Media not found' }
  }

  // 2. Delete from Storage
  const { error: storageError } = await supabase.storage.from(media.bucket).remove([media.file_path])

  if (storageError) {
    return { error: storageError.message }
  }

  // 3. Delete from DB
  const { error: dbError } = await supabase.from('media').delete().eq('id', id)

  if (dbError) {
    return { error: dbError.message }
  }

  revalidatePath('/admin/media')
  return { success: true }
}
