import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Cache Components: data is cached with 'use cache' + cacheTag, and the CMS expires
  // those tags through /api/revalidate when content changes.
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // The CMS already generates resized images (thumbnail / card / hero), so we serve
    // those directly instead of resizing again on the server. Saves CPU and RAM on EC2.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
