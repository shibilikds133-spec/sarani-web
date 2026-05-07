import { getMediaLibrary } from '@/lib/queries/media'
import { uploadMedia, deleteMedia } from '@/lib/actions/upload.actions'
<<<<<<< HEAD
import { Trash2, ExternalLink, FileIcon } from 'lucide-react'
import { formatDate } from '@/lib/utils/formatDate'
import { revalidatePath } from 'next/cache'
import Image from 'next/image'
import { MediaUploadButton } from '@/components/admin/MediaUploadButton'
=======
import { Trash2, Upload, ExternalLink, FileIcon } from 'lucide-react'
import { formatDate } from '@/lib/utils/formatDate'
import { revalidatePath } from 'next/cache'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

export default async function AdminMediaPage() {
  const media = await getMediaLibrary()

  async function handleUpload(formData: FormData) {
    'use server'
    await uploadMedia(formData)
    revalidatePath('/admin/media')
  }

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sarani-gold">Assets</p>
          <h1 className="mt-2 text-3xl font-semibold text-sarani-ink">Media Library</h1>
        </div>
        
        <form action={handleUpload} className="flex items-center gap-3">
          <input 
            type="file" 
            name="file" 
            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
            required
          />
          <select 
            name="bucket" 
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700"
          >
            <option value="editor-images">Editor Images</option>
            <option value="article-covers">Article Covers</option>
            <option value="issue-covers">Issue Covers</option>
            <option value="author-avatars">Author Avatars</option>
          </select>
<<<<<<< HEAD
          <MediaUploadButton />
=======
          <button 
            type="submit"
            className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sarani-leaf/90 transition-colors"
          >
            <Upload size={18} />
            Upload
          </button>
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
        </form>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {media.length === 0 ? (
          <div className="col-span-full py-20 text-center rounded-md border-2 border-dashed border-slate-200 bg-slate-50">
            <p className="text-slate-500">No media found. Upload your first asset to get started.</p>
          </div>
        ) : (
          media.map((item) => (
            <div key={item.id} className="group relative rounded-md border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-square bg-slate-100 flex items-center justify-center overflow-hidden">
                {item.mime_type?.startsWith('image/') ? (
<<<<<<< HEAD
                  <div className="relative w-full h-full">
                    <Image
                      src={item.public_url}
                      alt={item.file_name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
=======
                  <img 
                    src={item.public_url} 
                    alt={item.file_name} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
                ) : (
                  <FileIcon size={48} className="text-slate-300" />
                )}
              </div>
              
              <div className="p-3">
                <p className="text-xs font-medium text-slate-900 truncate" title={item.file_name}>
                  {item.file_name}
                </p>
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                  <span>{item.bucket.replace('-', ' ')}</span>
                  <span>{(item.file_size / 1024).toFixed(1)} KB</span>
                </div>
                <p className="mt-1 text-[10px] text-slate-400">
                  {item.created_at ? formatDate(item.created_at) : ''}
                </p>
              </div>

              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <a 
                  href={item.public_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-md bg-white/90 text-slate-700 hover:text-sarani-leaf shadow-sm"
                >
                  <ExternalLink size={14} />
                </a>
                <form action={async () => {
                  'use server'
                  await deleteMedia(item.id)
                  revalidatePath('/admin/media')
                }}>
                  <button className="p-1.5 rounded-md bg-white/90 text-slate-700 hover:text-red-500 shadow-sm">
                    <Trash2 size={14} />
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  )
}
