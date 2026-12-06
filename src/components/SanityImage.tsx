'use client'

import Image, { type ImageProps } from 'next/image'
import { isSanityImage, sanityImageLoader } from '@/lib/sanity-image-loader'

// Drop-in replacement for next/image: Sanity CDN images bypass /_next/image,
// anything else (local files) keeps the default Next.js loader.
export default function SanityImage(props: ImageProps) {
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} loader={isSanityImage(props.src) ? sanityImageLoader : props.loader} />
}
