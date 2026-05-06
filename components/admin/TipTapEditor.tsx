'use client'

import { EditorContent, useEditor } from '@tiptap/react'
import CharacterCount from '@tiptap/extension-character-count'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import StarterKit from '@tiptap/starter-kit'
import { useRef, useState } from 'react'
import { uploadMedia } from '@/lib/actions/upload.actions'
import { ImageIcon, Loader2 } from 'lucide-react'

interface TipTapEditorProps {
  content: object | null
  onChange: (json: object) => void
}

export function TipTapEditor({ content, onChange }: TipTapEditorProps) {
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ HTMLAttributes: { class: 'max-w-full rounded-md mt-4 mb-4' } }),
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Write your article here...' }),
      CharacterCount,
    ],
    content: content ?? '',
    immediatelyRender: false,
    onUpdate: ({ editor: activeEditor }) => onChange(activeEditor.getJSON()),
    editorProps: {
      attributes: {
        class: 'min-h-[400px] p-4 focus:outline-none prose max-w-none',
      },
    },
  })

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !editor) return

    try {
      setIsUploading(true)
      const formData = new FormData()
      formData.append('file', file)
      formData.append('bucket', 'editor-images')

      const result = await uploadMedia(formData)

      if (result.error) {
        alert(result.error)
        return
      }

      if (result.url) {
        editor.chain().focus().setImage({ src: result.url }).run()
      }
    } catch (err) {
      console.error('Failed to upload image:', err)
      alert('Failed to upload image')
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  return (
    <div className="overflow-hidden rounded-md border border-slate-300">
      <div className="flex flex-wrap gap-2 border-b border-slate-200 p-2 bg-slate-50 items-center">
        <button 
          className={`rounded border px-3 py-1.5 text-sm font-semibold transition ${editor?.isActive('bold') ? 'bg-slate-200 border-slate-400' : 'bg-white hover:bg-slate-100'}`} 
          onClick={() => editor?.chain().focus().toggleBold().run()} 
          type="button"
        >
          B
        </button>
        <button 
          className={`rounded border px-3 py-1.5 text-sm italic transition ${editor?.isActive('italic') ? 'bg-slate-200 border-slate-400' : 'bg-white hover:bg-slate-100'}`} 
          onClick={() => editor?.chain().focus().toggleItalic().run()} 
          type="button"
        >
          I
        </button>
        <button 
          className={`rounded border px-3 py-1.5 text-sm font-semibold transition ${editor?.isActive('heading', { level: 2 }) ? 'bg-slate-200 border-slate-400' : 'bg-white hover:bg-slate-100'}`} 
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} 
          type="button"
        >
          H2
        </button>
        <button 
          className={`rounded border px-3 py-1.5 text-sm font-semibold transition ${editor?.isActive('heading', { level: 3 }) ? 'bg-slate-200 border-slate-400' : 'bg-white hover:bg-slate-100'}`} 
          onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} 
          type="button"
        >
          H3
        </button>
        <button 
          className={`rounded border px-3 py-1.5 text-sm transition ${editor?.isActive('bulletList') ? 'bg-slate-200 border-slate-400' : 'bg-white hover:bg-slate-100'}`} 
          onClick={() => editor?.chain().focus().toggleBulletList().run()} 
          type="button"
        >
          List
        </button>

        <div className="w-px h-6 bg-slate-300 mx-1"></div>

        <input 
          type="file" 
          accept="image/*" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleImageUpload} 
        />
        <button
          className="rounded border bg-white px-3 py-1.5 text-sm flex items-center gap-2 hover:bg-slate-100 transition text-slate-700"
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
        >
          {isUploading ? <Loader2 size={16} className="animate-spin" /> : <ImageIcon size={16} />}
          <span>{isUploading ? 'Uploading...' : 'Image'}</span>
        </button>
      </div>
      <EditorContent editor={editor} className="bg-white" />
      <div className="border-t border-slate-200 p-2 text-xs text-slate-500 bg-slate-50 flex justify-between items-center">
        <span>{editor?.storage.characterCount.words() ?? 0} words</span>
        <span>{editor?.storage.characterCount.characters() ?? 0} characters</span>
      </div>
    </div>
  )
}
