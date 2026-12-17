import { PortableText } from '@portabletext/react'
import CourseCta from './CourseCta'

interface Props {
  fullDetails?: string
  description?: { _type: string; _key: string; [key: string]: unknown }[]
  ctaUrl?: string
  ctaButtonLabel?: string
  slug?: string
}

export default function CourseDetailsSection({ fullDetails, description, ctaUrl, ctaButtonLabel, slug }: Props) {
  if (!fullDetails && !description) return null

  const paragraphs = fullDetails ? fullDetails.split('\n').filter((p) => p.trim()) : []
  const last = paragraphs.length - 1

  return (
    <section className="crs-sec paper" aria-labelledby="crs-details-h">
      <div className="wrap">
        <div className="crs-head rv">
          <h2 id="crs-details-h" className="h-l">
            פרטים <span className="hand">נוספים</span>
          </h2>
        </div>
        <div className="crs-text">
          {paragraphs.map((para, i) => (
            <p
              key={i}
              className={`rv ${i === 0 && paragraphs.length > 1 ? 'crs-first' : i === last && last > 0 ? 'crs-last' : ''}`}
            >
              {para}
            </p>
          ))}
          {description && (
            <div className="crs-prose rv">
              <PortableText value={description} />
            </div>
          )}
          {ctaUrl && slug && (
            <div className="crs-btn rv">
              <CourseCta ctaUrl={ctaUrl} ctaButtonLabel={ctaButtonLabel} slug={slug} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
