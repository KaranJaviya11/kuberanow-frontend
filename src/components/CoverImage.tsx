import Image from 'next/image'

import { imageUrl } from '@/lib/urls'
import type { Media } from '@/lib/types'

type Props = {
  media: Media | null | undefined
  size?: 'thumbnail' | 'card' | 'hero'
  className?: string
  priority?: boolean
  sizes?: string
}

/**
 * Image from the CMS. The CMS already generates resized versions, so Next.js serves them
 * as-is (images.unoptimized) instead of resizing again on the small EC2 server.
 */
export function CoverImage({ media, size = 'card', className = '', priority, sizes = '100vw' }: Props) {
  const src = imageUrl(media, size)
  return (
    <div className={`relative overflow-hidden bg-tag ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={media?.alt ?? ''}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-3xl font-bold text-brand/30">K</div>
      )}
    </div>
  )
}
