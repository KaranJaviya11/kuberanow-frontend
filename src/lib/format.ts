import type { LexicalNode } from './types'

export function formatDate(iso?: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  })
}

/** Plain text of a Lexical document (for reading time). */
export function lexicalText(node?: LexicalNode): string {
  if (!node) return ''
  if (node.type === 'text') return node.text ?? ''
  return (node.children ?? []).map(lexicalText).join(' ')
}

export function readingTime(root?: LexicalNode) {
  const words = lexicalText(root).split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
