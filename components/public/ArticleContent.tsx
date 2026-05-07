type TipTapNode = {
  type?: string
  text?: string
  marks?: { type: string }[]
  content?: TipTapNode[]
  attrs?: Record<string, any>
}

function renderContent(node: TipTapNode): React.ReactNode {
  if (node.type === 'text') {
    let text: React.ReactNode = node.text
    if (node.marks) {
      node.marks.forEach((mark) => {
        if (mark.type === 'bold') text = <strong className="font-bold">{text}</strong>
        if (mark.type === 'italic') text = <em className="italic">{text}</em>
        if (mark.type === 'underline') text = <u className="underline">{text}</u>
      })
    }
    return text
  }

  const children = node.content?.map((child, i) => <span key={i}>{renderContent(child)}</span>)
  const headingLevel = Number(node.attrs?.level || 2)

  switch (node.type) {
    case 'heading':
      const classes = node.attrs?.level === 1 ? 'text-3xl font-bold' : 'text-2xl font-semibold'
      if (headingLevel === 1) {
        return <h1 className={`${classes} mt-8 mb-4 text-sarani-ink`}>{children}</h1>
      }
      if (headingLevel === 3) {
        return <h3 className={`${classes} mt-8 mb-4 text-sarani-ink`}>{children}</h3>
      }
      return <h2 className={`${classes} mt-8 mb-4 text-sarani-ink`}>{children}</h2>
    case 'paragraph':
      return <p className="my-4 leading-relaxed">{children}</p>
    case 'bulletList':
      return <ul className="my-4 ml-6 list-disc space-y-2">{children}</ul>
    case 'orderedList':
      return <ol className="my-4 ml-6 list-decimal space-y-2">{children}</ol>
    case 'listItem':
      return <li>{children}</li>
    case 'blockquote':
      return (
        <blockquote className="my-6 border-l-4 border-sarani-gold pl-4 italic text-slate-700">
          {children}
        </blockquote>
      )
    case 'horizontalRule':
      return <hr className="my-10 border-t border-slate-200" />
    case 'image':
      return (
        <figure className="my-10">
          <img
            src={node.attrs?.src}
            alt={node.attrs?.alt || ''}
            title={node.attrs?.title}
<<<<<<< HEAD
            loading="lazy"
            decoding="async"
=======
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d
            className="w-full rounded-lg shadow-sm"
          />
          {node.attrs?.title && (
            <figcaption className="mt-3 text-center text-sm text-slate-500">{node.attrs.title}</figcaption>
          )}
        </figure>
      )
    default:
      return children
  }
}

export function ArticleContent({ content }: { content: unknown }) {
  const doc = content as TipTapNode | null
  const nodes = doc?.content ?? []

  return (
    <div className="mt-10 text-lg leading-8 text-slate-800">
      {nodes.length === 0 ? (
        <p className="text-slate-500 italic">Content will appear here after publishing.</p>
      ) : (
        nodes.map((node, index) => <div key={index}>{renderContent(node)}</div>)
      )}
    </div>
  )
}
