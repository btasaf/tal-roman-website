import type { Metadata } from 'next'
import Image from '@/components/SanityImage'
import { fetchAllTestimonials, fetchCourses } from '@/lib/queries'
import { urlFor } from '@/sanity/client'
import type { Testimonial, Course } from '@/lib/types'
import Btn from '@/components/site/Btn'
import Arrow, { Lbl } from '@/components/site/Arrow'
import '@/styles/pages/recommendations.css'

export const metadata: Metadata = {
  title: 'המלצות',
  description: 'מה אומרים משתתפי הקורסים והסדנאות של טל רומן — חוויות אמיתיות מנשים שעברו תהליך של שינוי במיניות ובאינטימיות.',
  alternates: { canonical: 'https://www.talroman.com/recommendations' },
  openGraph: {
    title: 'המלצות | טל רומן',
    description: 'מה אומרים משתתפי הקורסים והסדנאות של טל רומן — חוויות אמיתיות מנשים שעברו תהליך של שינוי במיניות ובאינטימיות.',
    url: 'https://www.talroman.com/recommendations',
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'המלצות | טל רומן',
    description: 'מה אומרים משתתפי הקורסים והסדנאות של טל רומן — חוויות אמיתיות מנשים שעברו תהליך של שינוי במיניות ובאינטימיות.',
  },
}

const WALL_FIRST = 12

const COURSE_GROUPS = [
  { courseTitle: 'מה נשים רוצות במיטה', label: 'מה נשים רוצות במיטה' },
  { courseTitle: 'סדנת טנטרה זוגית', label: 'סדנת טנטרה זוגית' },
]

export default async function RecommendationsPage() {
  const [allTestimonials, courses] = await Promise.all([
    fetchAllTestimonials().catch(() => [] as Testimonial[]),
    fetchCourses().catch(() => [] as Course[]),
  ])

  const imageTestimonials = allTestimonials.filter((t: Testimonial) => t.image)

  function getGroupTestimonials(courseTitle: string) {
    return allTestimonials
      .filter((t: Testimonial) =>
        t.courseTitle &&
        (t.courseTitle.includes(courseTitle) || courseTitle.includes(t.courseTitle))
      )
      .slice(0, 4)
  }

  function findCourse(courseTitle: string): Course | undefined {
    return courses.find((c: Course) =>
      c.title.includes(courseTitle) || courseTitle.includes(c.title)
    )
  }

  const shot = (t: Testimonial, i: number) => (
    <figure key={i} className={`rec-shot rv d${(i % 4) + 1}`}>
      <Image
        src={urlFor(t.image as object).width(640).url()}
        alt={`המלצה של ${t.name}`}
        width={640}
        height={800}
        sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
      />
      <figcaption>
        <b>{t.name}</b>
        {t.courseTitle && <span>{t.courseTitle}</span>}
      </figcaption>
    </figure>
  )

  return (
    <main id="main" className="rec-page">
      <section className="rec-hero">
        <div className="wrap">
          <p className="eyebrow rv">המלצות</p>
          <h1 className="h-l rv d1">
            {'מה אומרים '}
            <span className="hand">עלי</span>
          </h1>
          <HeartLine />
          <p className="lead rv d2">חוויות אמיתיות של נשים שהשתתפו בסדנאות ובקורסים</p>
        </div>
      </section>

      {/* Image gallery */}
      {imageTestimonials.length > 0 && (
        <section className="rec-gal" aria-labelledby="rec-gal-h">
          <div className="wrap">
            <h2 id="rec-gal-h" className="rec-vh">גלריית תמונות</h2>
            <div className="rec-wall">{imageTestimonials.slice(0, WALL_FIRST).map(shot)}</div>
            {imageTestimonials.length > WALL_FIRST && (
              <details className="rec-more">
                <summary className="btn ghost">
                  <Lbl>לעוד המלצות</Lbl>
                  <Arrow />
                </summary>
                <div className="rec-wall">{imageTestimonials.slice(WALL_FIRST).map((t, i) => shot(t, i + WALL_FIRST))}</div>
              </details>
            )}
          </div>
        </section>
      )}

      {/* Course groups */}
      {COURSE_GROUPS.map((group, gi) => {
        const groupItems = getGroupTestimonials(group.courseTitle)
        const course = findCourse(group.courseTitle)
        const words = group.label.split(' ')
        const last = words.pop()

        return (
          <section key={gi} className={`rec-group ${gi % 2 === 0 ? 'paper' : 'rose'}`}>
            <div className="wrap">
              <h2 className="h-l rv">
                {words.join(' ') + ' '}
                <span className="hand end">{last}</span>
              </h2>

              {groupItems.length > 0 ? (
                <div className="rec-quotes">
                  {groupItems.map((t: Testimonial, i: number) => (
                    <figure key={i} className={`rec-q rv d${(i % 4) + 1}`}>
                      {t.image && (
                        <div className="img">
                          <Image
                            src={urlFor(t.image as object).width(600).url()}
                            alt={`המלצה של ${t.name}`}
                            width={600}
                            height={750}
                            sizes="(max-width: 980px) 100vw, 25vw"
                          />
                        </div>
                      )}
                      {t.body && (
                        <blockquote>
                          <p>{t.body}</p>
                        </blockquote>
                      )}
                      <figcaption>
                        <b>{t.name}</b>
                        {t.courseTitle && <span>{t.courseTitle}</span>}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <p className="lead rec-empty">המלצות בקרוב...</p>
              )}

              <div className="rec-cta rv">
                {course ? (
                  <Btn href={`/courses/${course.slug}`} variant="red">{`לפרטי הסדנה — ${group.label}`}</Btn>
                ) : (
                  <Btn href="/sexacademy" variant="ghost">לכל הקורסים</Btn>
                )}
              </div>
            </div>
          </section>
        )
      })}
    </main>
  )
}

function HeartLine() {
  return (
    <svg className="heart-line rv d2" viewBox="0 0 180 40" fill="none" aria-hidden="true">
      <path d="M0 22h58l8-12 8 22 8-16 6 6h8" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="beat" d="M112 30c-6-5-12-9-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 6-6 10-12 15z" fill="#A3313D" />
      <path d="M128 22h52" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
