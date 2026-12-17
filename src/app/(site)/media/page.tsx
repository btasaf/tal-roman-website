import type { Metadata } from 'next'
import Image from '@/components/SanityImage'
import { fetchMediaMentions } from '@/lib/queries'
import { getImageUrl } from '@/lib/image-utils'
import { SOURCE_LABELS, MEDIA_TYPE_LABELS } from '@/lib/constants'
import type { MediaMention } from '@/lib/types'
import { urlFor } from '@/sanity/client'
import '@/styles/pages/media.css'

export const metadata: Metadata = {
  title: 'טל רומן בתקשורת',
  description: 'כתבות, ראיונות והופעות תקשורתיות של טל רומן — מדריכת מיניות ואינטימיות — ב-ynet, מאקו, וואלה ועוד.',
  alternates: { canonical: 'https://www.talroman.com/media' },
  openGraph: {
    title: 'טל רומן בתקשורת',
    description: 'כתבות, ראיונות והופעות תקשורתיות של טל רומן — מדריכת מיניות ואינטימיות — ב-ynet, מאקו, וואלה ועוד.',
    url: 'https://www.talroman.com/media',
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'טל רומן בתקשורת',
    description: 'כתבות, ראיונות והופעות תקשורתיות של טל רומן — מדריכת מיניות ואינטימיות — ב-ynet, מאקו, וואלה ועוד.',
  },
}

const LOGOS = [
  { src: 'keshet12', alt: 'קשת 12', sq: true },
  { src: 'mako', alt: 'mako' },
  { src: 'kan11', alt: 'כאן 11' },
  { src: 'ynet', alt: 'ynet' },
  { src: 'at', alt: 'מגזין את', sq: true },
  { src: 'sheee', alt: 'Sheee וואלה' },
  { src: '102fm', alt: '102FM' },
  { src: 'chicklist', alt: 'Chick List' },
]

const DELAYS = ['d1', 'd2', 'd3']

export default async function MediaPage() {
  const mentions: MediaMention[] = await fetchMediaMentions().catch(() => [])

  return (
    <main id="main" className="media-page">
      <section className="phero">
        <div className="wrap">
          <div className="copy">
            <p className="kicker rv">בפריים טיים</p>
            <h1 className="h-xl rv d1">
              {'טל רומן '}
              <span className="hand end">בתקשורת</span>
            </h1>
            <p className="lead rv d2">מה אמרו עליי ב-ynet, מאקו, וואלה ועוד</p>
          </div>
          <div className="pic">
            <img data-fx="0.5" data-fy="0.22" src="/assets/img/hero-4.webp" alt="טל רומן" />
          </div>
        </div>
      </section>

      <section className="media mp-logos" aria-label="הופעות בתקשורת">
        <div className="wrap logos rv">
          <ul>
            {LOGOS.map((l) => (
              <li key={l.src} className={l.sq ? 'sq' : ''}>
                <img src={`/assets/img/logos/${l.src}.webp`} alt={l.alt} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mp-list">
        <div className="wrap">
          <h2 className="h-l mp-title rv">
            {'כתבות, ראיונות '}
            <span className="hand end">ופודקאסטים</span>
          </h2>

          {mentions.length === 0 && <p className="lead mp-empty">כתבות בקרוב...</p>}

          <div className="mp-grid">
            {mentions.map((item, i) => {
              const thumbUrl = getImageUrl(item.thumbnail, 'media')
              const logoUrl = item.logo ? urlFor(item.logo).width(160).height(80).url() : null
              const source = SOURCE_LABELS[item.source] ?? item.source
              const type = item.mediaType ? MEDIA_TYPE_LABELS[item.mediaType] ?? item.mediaType : null

              return (
                <a
                  key={i}
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mcard rv ${DELAYS[i % 3]}`}
                >
                  <div className="img">
                    {thumbUrl ? (
                      <Image
                        src={thumbUrl}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      />
                    ) : (
                      <span className="ph" aria-hidden="true" />
                    )}
                    {type && <span className={`type t-${item.mediaType}`}>{type}</span>}
                    {logoUrl && (
                      <span className="olog">
                        <Image src={logoUrl} alt={item.logoAlt || source} width={70} height={35} />
                      </span>
                    )}
                  </div>
                  <div className="body">
                    <p className="src">
                      {source}
                      {item.upperTitle && <span> · {item.upperTitle}</span>}
                    </p>
                    <h3>{item.title}</h3>
                    {item.excerpt && <p className="ex">{item.excerpt}</p>}
                    <div className="foot">
                      {item.publicationDate ? (
                        <time dateTime={item.publicationDate}>
                          {new Date(item.publicationDate).toLocaleDateString('he-IL')}
                        </time>
                      ) : (
                        <span />
                      )}
                      <span className="more">
                        לחצו כאן
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path d="M20 12H4m6-6-6 6 6 6" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
