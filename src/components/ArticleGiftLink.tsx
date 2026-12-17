'use client'

import Link from 'next/link'
import Image from '@/components/SanityImage'
import Arrow from '@/components/site/Arrow'
import { useCrmTracking } from '@/hooks/useCrmTracking'

interface Props {
  giftSlug: string
  giftTitle: string
  imgUrl: string | null
  articleSlug: string
}

export default function ArticleGiftLink({ giftSlug, giftTitle, imgUrl, articleSlug }: Props) {
  const { track } = useCrmTracking()

  return (
    <Link
      href={`/gifts/${giftSlug}`}
      className="ar-gift"
      onClick={() => track(`gift-cta-click/article/${articleSlug}/${giftSlug}`)}
    >
      {imgUrl && (
        <span className="img">
          <Image src={imgUrl} alt="" fill sizes="(max-width: 980px) 45vw, 260px" />
        </span>
      )}
      <span className="t">{giftTitle}</span>
      <span className="go">
        קבל עכשיו
        <Arrow />
      </span>
    </Link>
  )
}
