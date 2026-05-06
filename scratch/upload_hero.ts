import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

const supabaseUrl = 'https://lvfpgvbbdgxqthfiobsz.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2ZnBndmJiZGd4cXRoZmlvYnN6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzkwNTc2OSwiZXhwIjoyMDkzNDgxNzY5fQ.HOomQjt-tFNUHRv3rB8uj_y7iMpWCv0LDYOJQG8ANCc'

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function uploadHero() {
  const filePath = path.join(process.cwd(), 'public', 'sarani', 'hero-scene.png')
  if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath)
    return
  }
  const fileBuffer = fs.readFileSync(filePath)
  const fileName = `homepage-hero/hero-scene-${Date.now()}.png`

  console.log('Uploading to Supabase...')
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('editor-images')
    .upload(fileName, fileBuffer, {
      contentType: 'image/png',
      upsert: true
    })

  if (uploadError) {
    console.error('Upload failed:', uploadError)
    return
  }

  const { data: { publicUrl } } = supabase.storage
    .from('editor-images')
    .getPublicUrl(fileName)

  console.log('Public URL:', publicUrl)

  console.log('Updating settings...')
  const { error: dbError } = await supabase
    .from('settings')
    .upsert({ key: 'home_hero_image_url', value: publicUrl })

  if (dbError) {
    console.error('Database update failed:', dbError)
    return
  }

  console.log('Success! Hero image updated to Supabase URL.')
}

uploadHero()
