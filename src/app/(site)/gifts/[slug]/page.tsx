import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  fetchGiftBySlug,
  fetchGifts,
  fetchAllTestimonials,
  fetchMediaMentions,
  fetchHomepageSection,
} from '@/lib/queries'
import type { Gift, Testimonial } from '@/lib/types'
import { getImageUrl } from '@/lib/image-utils'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import GiftPageContent from '@/components/GiftPageContent'
import CourseTestimonials from '@/components/course/CourseTestimonials'
import Btn from '@/components/site/Btn'
import Image from '@/components/SanityImage'
import { urlFor } from '@/sanity/client'
import { SOURCE_LABELS, MEDIA_TYPE_LABELS } from '@/lib/constants'
import type { MediaMention } from '@/lib/types'
import '@/styles/pages/course.css'
import '@/styles/pages/gift.css'

interface Props { params: Promise<{ slug: string }> }

// Don't generate pages for unknown slugs - return 404 immediately
export const dynamicParams = false

export async function generateStaticParams() {
  const gifts: Gift[] = await fetchGifts().catch(() => [])
  return gifts.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const gift = await fetchGiftBySlug(decodeURIComponent(slug)).catch(() => null)
  if (!gift) return { title: 'מתנה לא נמצאה' }
  const imageUrl = getImageUrl(gift.image ?? null, 'detail')
  const canonicalUrl = `https://www.talroman.com/gifts/${slug}`
  const title = gift.heroHeadline ?? gift.title
  const description = gift.secondaryText ?? gift.subtitle
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      locale: 'he_IL',
      type: 'website',
      ...(imageUrl ? { images: [{ url: imageUrl, width: 1200, height: 600 }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  }
}

// Press mentions from Sanity, as small cards linking out.
function GiftMedia({ mentions }: { mentions: MediaMention[] }) {
  const list = mentions.filter((m) => m.externalUrl).slice(0, 8)
  if (list.length === 0) return null
  return (
    <section className="crs-sec paper" aria-labelledby="gft-media-h">
      <div className="wrap">
        <div className="crs-head rv">
          <h2 id="gft-media-h" className="h-l">
            מהתקשורת
          </h2>
        </div>
        <div className="gft-media">
          {list.map((m, i) => {
            const thumb = m.thumbnail ? urlFor(m.thumbnail).width(480).height(300).url() : null
            return (
              <a key={i} className={`gft-mc rv d${(i % 4) + 1}`} href={m.externalUrl} target="_blank" rel="noopener noreferrer">
                <span className="img">
                  {thumb && <Image src={thumb} alt="" fill sizes="(max-width: 980px) 50vw, 25vw" />}
                </span>
                <span className="txt">
                  <small>{SOURCE_LABELS[m.source] ?? m.source}</small>
                  <b>{m.title}</b>
                  <em>{MEDIA_TYPE_LABELS[m.mediaType ?? ''] ?? 'לחצו כאן'}</em>
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Short "about Tal" block (bio + quote from Sanity's homepage document).
function GiftAbout({ image, bio, quote }: { image: object | null; bio: string; quote: string }) {
  const src = image ? urlFor(image).width(900).height(1100).url() : null
  return (
    <section className="crs-sec sage gft-about" aria-labelledby="gft-about-h">
      <div className="wrap">
        <div className="gft-about-pic rv">
          {src ? (
            <Image src={src} alt="טל רומן" fill sizes="(max-width: 980px) 80vw, 40vw" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/assets/img/hero-1.webp" alt="טל רומן" loading="lazy" />
          )}
        </div>
        <div className="gft-about-copy">
          <h2 id="gft-about-h" className="h-l rv">
            טל <span className="hand">רומן</span>
          </h2>
          {bio && <p className="gft-bio rv d1">{bio}</p>}
          {quote && <blockquote className="rv d2">&quot;{quote}&quot;</blockquote>}
          <div className="rv d3">
            <Btn href="/about">להיכרות קצת יותר מעמיקה</Btn>
          </div>
        </div>
      </div>
    </section>
  )
}

export default async function GiftPage({ params }: Props) {
  const { slug } = await params

  const [gift, testimonials, mediaMentions, homepage] = await Promise.all([
    fetchGiftBySlug(decodeURIComponent(slug)).catch(() => null),
    fetchAllTestimonials().catch(() => [] as Testimonial[]),
    fetchMediaMentions().catch(() => []),
    fetchHomepageSection().catch(() => null),
  ])

  if (!gift) notFound()

  return (
    <main id="main" className="gft">
      <BreadcrumbJsonLd items={[
        { name: 'דף הבית', url: 'https://www.talroman.com' },
        { name: gift.title, url: `https://www.talroman.com/gifts/${slug}` },
      ]} />
      <GiftPageContent gift={gift} slug={slug} />

      <CourseTestimonials testimonials={testimonials} />

      <GiftMedia mentions={mediaMentions} />

      {(homepage?.aboutBio || homepage?.aboutQuote || homepage?.aboutImage) && (
        <GiftAbout
          image={homepage?.aboutImage ?? null}
          bio={homepage?.aboutBio ?? ''}
          quote={homepage?.aboutQuote ?? ''}
        />
      )}
    </main>
  )
}
