import { fetchGifts } from '@/lib/queries'
import { urlFor } from '@/sanity/client'
import ArticleGiftLink from '@/components/ArticleGiftLink'

interface Props {
  articleSlug: string
}

export default async function ArticleGiftSidebar({ articleSlug }: Props) {
  const gifts = await fetchGifts().catch(() => [])
  if (!gifts.length) return null

  return (
    <aside className="ar-gifts" aria-labelledby="ar-gifts-title">
      <div className="ar-gifts-in">
        <p className="eyebrow">מתנה בשבילך</p>
        <h2 id="ar-gifts-title">הדרכה חינמית <span className="hand">מטל</span></h2>

        <ul>
          {gifts.slice(0, 2).map((gift) => {
            const imgUrl = gift.image
              ? urlFor(gift.image as object).width(480).height(320).url()
              : null

            return (
              <li key={gift.slug}>
                <ArticleGiftLink
                  giftSlug={gift.slug}
                  giftTitle={gift.title}
                  imgUrl={imgUrl}
                  articleSlug={articleSlug}
                />
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
