'use client'

import { useState } from 'react'
import { TipTapEditor } from '@/components/admin/TipTapEditor'

export function ArticleContentField({ content }: { content?: object | null }) {
  const [json, setJson] = useState<object | null>(content ?? null)

  return (
    <div className="space-y-2">
      <input name="content_json" type="hidden" value={json ? JSON.stringify(json) : ''} />
      <TipTapEditor content={json} onChange={setJson} />
    </div>
  )
}
