import type { ImageLoaderProps } from 'next/image'

// Serve Sanity images straight from Sanity's image CDN instead of Vercel Image
// Optimization. Keeps the URL's existing params (crop rect, q, aspect from w/h),
// never asks for more than the preset width the URL was built with (same as the
// optimizer, which doesn't upscale), and lets Sanity pick WebP/AVIF.
export function sanityImageLoader({ src, width, quality }: ImageLoaderProps): string {
  const url = new URL(src)
  const params = url.searchParams
  const baseW = Number(params.get('w')) || 0
  const baseH = Number(params.get('h')) || 0
  const w = baseW ? Math.min(width, baseW) : width
  if (baseW && baseH) params.set('h', String(Math.round((baseH * w) / baseW)))
  params.set('w', String(w))
  if (!params.has('q')) params.set('q', String(quality ?? 75))
  params.set('auto', 'format')
  return url.toString()
}

export function isSanityImage(src: unknown): src is string {
  return typeof src === 'string' && src.startsWith('https://cdn.sanity.io/')
}
