type TipTapNode = {
  text?: string
  content?: TipTapNode[]
}

export function extractTipTapText(content: unknown): string {
  if (!content || typeof content !== 'object') {
    return ''
  }

  const node = content as TipTapNode
  const parts: string[] = []

  function walk(current: TipTapNode) {
    if (current.text) {
      parts.push(current.text)
    }

    current.content?.forEach(walk)
  }

  walk(node)
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

export function parseTipTapContent(value: FormDataEntryValue | null) {
  if (!value || typeof value !== 'string') {
    return null
  }

  try {
    return JSON.parse(value) as unknown
  } catch {
    return null
  }
}
