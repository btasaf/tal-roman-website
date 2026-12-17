import type { Testimonial } from '@/lib/types'

interface Props {
  testimonials: Testimonial[]
  max?: number
  className?: string
}

// Written testimonials from Sanity, as quiet paper cards.
export default function CourseTestimonials({ testimonials, max = 6, className = 'linen' }: Props) {
  const list = testimonials.filter((t) => t.body?.trim()).slice(0, max)
  if (list.length === 0) return null

  return (
    <section className={`crs-sec ${className}`} aria-labelledby="crs-tst-h">
      <div className="wrap">
        <div className="crs-head rv">
          <h2 id="crs-tst-h" className="h-l">
            כמה מילים שכתבתם <span className="hand">לי</span>
          </h2>
        </div>
        <div className="crs-tst">
          {list.map((t, i) => (
            <figure key={i} className={`crs-q rv d${(i % 3) + 1}`}>
              <blockquote>{t.body}</blockquote>
              <figcaption>
                {t.name}
                {t.courseTitle && <small>{t.courseTitle}</small>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
