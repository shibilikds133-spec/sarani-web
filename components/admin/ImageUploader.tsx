'use client'

export function ImageUploader() {
  return (
    <label className="block rounded-md border border-dashed border-slate-300 p-5 text-sm text-slate-600">
      Upload image
      <input className="mt-3 block w-full text-sm" type="file" accept="image/*" />
    </label>
  )
}
