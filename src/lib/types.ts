/** Shapes of the data returned by the Payload CMS REST API (only the fields we use). */

export type Paginated<T> = {
  docs: T[]
  totalDocs: number
  page: number
  hasNextPage: boolean
}

export type Category = {
  id: number
  name: string
  slug: string
  description?: string | null
  order?: number | null
  showInNav?: boolean | null
}

type ImageSize = { url?: string | null; width?: number | null; height?: number | null }

export type Media = {
  id: number
  alt: string
  url?: string | null
  width?: number | null
  height?: number | null
  sizes?: { thumbnail?: ImageSize; card?: ImageSize; hero?: ImageSize }
}

export type ArticleCard = {
  id: number
  title: string
  slug: string
  excerpt: string
  coverImage: Media | null
  category: Category | null
  publishedAt?: string | null
  authorName?: string | null
  featured?: boolean | null
}

/** Lexical rich-text JSON as stored by Payload. */
export type LexicalNode = {
  type: string
  children?: LexicalNode[]
  text?: string
  format?: number | string
  tag?: string
  listType?: 'bullet' | 'number' | 'check'
  url?: string
  fields?: { url?: string; newTab?: boolean; linkType?: string }
  value?: Media | number
  [key: string]: unknown
}

export type Article = ArticleCard & {
  content: { root: LexicalNode }
  updatedAt: string
}
