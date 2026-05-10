import type { Post } from '@apex/types'

export function textToLexical(text: string): NonNullable<Post['content']> {
  return {
    root: {
      type: 'root',
      children: [
        {
          type: 'paragraph',
          version: 1,
          children: [{ type: 'text', text, version: 1 }],
        },
      ],
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  }
}

export function lexicalToText(content: Post['content']): string {
  if (!content) return ''
  const extract = (node: Record<string, unknown>): string => {
    if (typeof node.text === 'string') return node.text
    if (Array.isArray(node.children))
      return (node.children as Record<string, unknown>[]).map(extract).join('')
    return ''
  }
  return extract(content.root as unknown as Record<string, unknown>)
}
