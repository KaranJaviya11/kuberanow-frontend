import Link from 'next/link'
import type { ReactNode } from 'react'

import { imageUrl } from '@/lib/urls'
import type { LexicalNode, Media } from '@/lib/types'

/**
 * Renders Payload's Lexical rich-text JSON as React elements.
 * Supports what the CMS editor produces by default: paragraphs, headings, bold/italic/
 * underline/strikethrough/code, lists, quotes, links, line breaks, horizontal rules and images.
 */

// Lexical stores text formatting as a bitmask.
const IS_BOLD = 1
const IS_ITALIC = 2
const IS_STRIKETHROUGH = 4
const IS_UNDERLINE = 8
const IS_CODE = 16
const IS_SUBSCRIPT = 32
const IS_SUPERSCRIPT = 64

function renderText(node: LexicalNode, key: number): ReactNode {
  let el: ReactNode = node.text
  const f = typeof node.format === 'number' ? node.format : 0
  if (f & IS_CODE) el = <code key={key}>{el}</code>
  if (f & IS_BOLD) el = <strong key={key}>{el}</strong>
  if (f & IS_ITALIC) el = <em key={key}>{el}</em>
  if (f & IS_UNDERLINE) el = <u key={key}>{el}</u>
  if (f & IS_STRIKETHROUGH) el = <s key={key}>{el}</s>
  if (f & IS_SUBSCRIPT) el = <sub key={key}>{el}</sub>
  if (f & IS_SUPERSCRIPT) el = <sup key={key}>{el}</sup>
  return <span key={key}>{el}</span>
}

function linkHref(node: LexicalNode) {
  // Links to other CMS documents ("internal" links) point back to the home page;
  // normal URL links are used as-is.
  if (node.fields?.linkType === 'internal') return '/'
  return node.fields?.url || node.url || '#'
}

const alignStyle = (node: LexicalNode) =>
  typeof node.format === 'string' && ['center', 'right', 'justify'].includes(node.format)
    ? { textAlign: node.format as 'center' | 'right' | 'justify' }
    : undefined

function renderNodes(nodes: LexicalNode[] = []): ReactNode[] {
  return nodes.map((node, i) => {
    const children = renderNodes(node.children)
    switch (node.type) {
      case 'text':
        return renderText(node, i)
      case 'linebreak':
        return <br key={i} />
      case 'tab':
        return <span key={i}>{'\t'}</span>
      case 'paragraph':
        return (
          <p key={i} style={alignStyle(node)}>
            {children}
          </p>
        )
      case 'heading': {
        const Tag = (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(node.tag ?? '') ? node.tag : 'h2') as 'h2'
        return (
          <Tag key={i} style={alignStyle(node)}>
            {children}
          </Tag>
        )
      }
      case 'list':
        return node.listType === 'number' ? <ol key={i}>{children}</ol> : <ul key={i}>{children}</ul>
      case 'listitem':
        return <li key={i}>{children}</li>
      case 'quote':
        return <blockquote key={i}>{children}</blockquote>
      case 'horizontalrule':
        return <hr key={i} />
      case 'link':
      case 'autolink': {
        const href = linkHref(node)
        const external = /^https?:\/\//.test(href)
        return external ? (
          <a key={i} href={href} target={node.fields?.newTab ? '_blank' : undefined} rel="noopener noreferrer">
            {children}
          </a>
        ) : (
          <Link key={i} href={href}>
            {children}
          </Link>
        )
      }
      case 'upload': {
        const media = node.value as Media
        const src = imageUrl(media, 'hero')
        if (!src) return null
        return (
          <figure key={i}>
            {/* eslint-disable-next-line @next/next/no-img-element -- CMS already serves resized images */}
            <img src={src} alt={media.alt ?? ''} loading="lazy" />
            {media.alt && <figcaption>{media.alt}</figcaption>}
          </figure>
        )
      }
      default:
        return children.length ? <span key={i}>{children}</span> : null
    }
  })
}

export function RichText({ root, className }: { root?: LexicalNode; className?: string }) {
  if (!root) return null
  return <div className={className}>{renderNodes(root.children)}</div>
}
