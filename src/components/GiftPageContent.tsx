import Image from '@/components/SanityImage'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { getImageUrl } from '@/lib/image-utils'
import GiftForm from '@/components/GiftForm'
import Btn from '@/components/site/Btn'
import type { Gift } from '@/lib/types'

const bodyComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
  },
}

export default function GiftPageContent({ gift, slug }: { gift: Gift; slug: string }) {
  const imageUrl = getImageUrl(gift.image ?? null, 'section')

  return (
    <>
      {/* ── Hero ── */}
      <section className="gft-hero">
        <div className="gft-pic">
          {imageUrl ? (
            <Image src={imageUrl} alt={gift.title} fill priority sizes="(max-width: 980px) 100vw, 45vw" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/assets/img/big-671.webp" alt="טל רומן" fetchPriority="high" />
          )}
        </div>
        <div className="gft-copy">
          {gift.subtitle && <p className="gft-tag rv">{gift.subtitle}</p>}
          {gift.heroSubheadline && <p className="gft-sub rv d1">{gift.heroSubheadline}</p>}
          <h1 className="rv d1">{gift.heroHeadline ?? gift.title}</h1>
          <div className="rv d2">
            <Btn href="#gift-cta" variant="red" className="gft-go">
              קבל עכשיו — בחינם
            </Btn>
          </div>
        </div>
      </section>

      {/* ── Main body ── */}
      {gift.mainBody && gift.mainBody.length > 0 && (
        <section className="crs-sec paper" aria-labelledby="gft-body-h">
          <div className="wrap">
            <div className="crs-head rv">
              <h2 id="gft-body-h" className="h-l">{gift.title}</h2>
            </div>
            <div className="crs-text gft-body rv d1">
              <PortableText value={gift.mainBody} components={bodyComponents} />
              {gift.secondaryText && (
                <div className="ty-extra gft-note">
                  <p>{gift.secondaryText}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── What you'll get ── */}
      {gift.listItems && gift.listItems.length > 0 && (
        <section className="crs-sec rose" aria-labelledby="gft-list-h">
          <div className="wrap">
            <div className="crs-head rv">
              <h2 id="gft-list-h" className="h-l">
                בהדרכה הזו <span className="hand">תקבל:</span>
              </h2>
            </div>
            <div className="ty-course crs-card rv d1">
              <ul className="ty-list">
                {gift.listItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── CTA / Form ── */}
      <section id="gift-cta" className="crs-sec gft-cta" aria-labelledby="gft-cta-h">
        <div className="wrap">
          <div className="crs-head rv">
            <h2 id="gft-cta-h" className="h-l">
              קבל עכשיו את ההדרכה <span className="hand">בחינם</span>
            </h2>
            <p className="lead">השאר פרטים ואשלח לך ישירות</p>
          </div>
          <div className="gft-formbox rv d1">
            <GiftForm
              tag={gift.crmTags}
              status={gift.crmStatus}
              enrollToSchool={gift.enrollToSchool}
              slug={slug}
            />
          </div>
        </div>
      </section>
    </>
  )
}
