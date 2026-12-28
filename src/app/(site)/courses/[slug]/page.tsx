import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from '@/components/SanityImage'
import { fetchAllTestimonials, fetchCourseBySlug, fetchCourses, fetchTestimonials } from '@/lib/queries'
import { getImageUrl } from '@/lib/image-utils'
import type { Course } from '@/lib/types'
import { CourseJsonLd, BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd'
import CourseTestimonials from '@/components/course/CourseTestimonials'
import LeadForm from '@/components/course/LeadForm'
import CourseCta from '@/components/course/CourseCta'
import { COURSE_TYPE_LABELS } from '@/lib/constants'
import CourseLearnSection from '@/components/course/CourseLearnSection'
import CourseWhoSection from '@/components/course/CourseWhoSection'
import CoursePricingSection from '@/components/course/CoursePricingSection'
import CourseFAQSection from '@/components/course/CourseFAQSection'
import CourseDetailsSection from '@/components/course/CourseDetailsSection'
import WomanWantsSales, { WOMAN_WANTS_FAQ } from '@/components/course/WomanWantsSales'
import '@/styles/pages/course.css'

interface Props { params: Promise<{ slug: string }> }

// Don't generate pages for unknown slugs - return 404 immediately
export const dynamicParams = false

export async function generateStaticParams() {
  const courses: Course[] = await fetchCourses().catch(() => [])
  return courses.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const course: Course | null = await fetchCourseBySlug(slug).catch(() => null)
  if (!course) return { title: 'קורס לא נמצא' }
  const imageUrl = getImageUrl(course.primaryImage ?? course.thumbnail, 'detail')
  const canonicalUrl = `https://www.talroman.com/courses/${slug}`
  const title = course.seoTitle ?? `${course.title} — טל רומן`
  const description = course.seoDescription ?? course.shortDescription
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      locale: 'he_IL',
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

// The designer's photos for the SexAcademy courses (with face position for the crop).
const COURSE_PHOTOS: Record<string, { src: string; fx: number; fy: number }> = {
  'what-woman-wants': { src: '/assets/img/course-ww-banner.webp', fx: 0.5, fy: 0 },
  'what-man-wants': { src: '/assets/img/course-mw-banner2.webp', fx: 0.45, fy: 0.52 },
  'two-for-tantra': { src: '/assets/img/tantra.webp', fx: 0.487, fy: 0.349 },
  'talk-me-into-it': { src: '/assets/img/course-talk.webp', fx: 0.395, fy: 0.29 },
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params
  const [course, testimonials] = await Promise.all([
    fetchCourseBySlug(slug).catch(() => null),
    (slug === 'what-woman-wants' ? fetchAllTestimonials() : fetchTestimonials()).catch(() => []),
  ])
  if (!course) notFound()
  // Tal's new sales page (copy from her final content sketch) – other courses keep the shared layout for now.
  const isSalesPage = slug === 'what-woman-wants'

  const heroImageUrl = getImageUrl(course.primaryImage ?? course.thumbnail, 'banner')
  const photo = COURSE_PHOTOS[slug]
  const ctaUrl = course.purchaseUrl || course.landingPageUrl
  const hasContactForm = !course.purchaseUrl
  const typeLabel = course.type ? COURSE_TYPE_LABELS[course.type] : undefined

  return (
    <main id="main" className="crs">
      <CourseJsonLd
        title={course.title}
        description={course.shortDescription}
        price={course.price}
        url={`https://www.talroman.com/courses/${slug}`}
      />
      <BreadcrumbJsonLd items={[
        { name: 'דף הבית', url: 'https://www.talroman.com' },
        { name: 'SexAcademy', url: 'https://www.talroman.com/sexacademy' },
        { name: course.title, url: `https://www.talroman.com/courses/${slug}` },
      ]} />
      {isSalesPage ? (
        <FaqJsonLd items={WOMAN_WANTS_FAQ} />
      ) : (
        course.faq && course.faq.length > 0 && <FaqJsonLd items={course.faq} />
      )}

      {isSalesPage ? (
        <WomanWantsSales
          slug={slug}
          ctaUrl={ctaUrl}
          price={course.price}
          guarantee={course.cancellationPolicy}
          testimonials={testimonials}
        />
      ) : (<>

      {/* ── HERO ── */}
      <section className="phero crs-hero">
        <div className="wrap">
          <div className="copy">
            <p className="eyebrow rv">
              SexAcademy{typeLabel ? ` · ${typeLabel}` : ''}
            </p>
            <h1 className="rv d1">{course.title}</h1>
            {course.shortDescription && <p className="lead rv d2">{course.shortDescription}</p>}
            {course.paragraphBelowSubtitle && <p className="crs-sub rv d2">{course.paragraphBelowSubtitle}</p>}
            <div className="crs-cta rv d3">
              <CourseCta ctaUrl={ctaUrl} ctaButtonLabel={course.ctaButtonLabel} slug={slug} />
              {course.price && (
                <p className={`crs-price${course.price.length > 14 ? ' long' : ''}`}>
                  <small>מחיר</small>
                  {course.price}
                </p>
              )}
            </div>
          </div>
          {(photo || heroImageUrl) && (
            <div className="pic">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo.src} alt={course.title} data-fx={photo.fx} data-fy={photo.fy} fetchPriority="high" />
              ) : (
                <Image src={heroImageUrl!} alt={course.title} fill priority sizes="(max-width: 980px) 100vw, 50vw" />
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── FULL DETAILS ── */}
      <CourseDetailsSection
        fullDetails={course.fullDetails}
        description={course.description}
        ctaUrl={ctaUrl}
        ctaButtonLabel={course.ctaButtonLabel}
        slug={slug}
      />

      {/* ── WHAT YOU'LL LEARN ── */}
      <CourseLearnSection items={course.whatYoullLearn ?? []} />

      {/* ── WHO IS IT FOR ── */}
      <CourseWhoSection items={course.whoIsItFor ?? []} />

      {/* ── TESTIMONIALS ── */}
      <CourseTestimonials testimonials={testimonials} />

      {/* ── PRICING ── */}
      <CoursePricingSection
        price={course.price}
        location={course.location}
        cancellationPolicy={course.cancellationPolicy}
        ctaText={course.ctaText}
        ctaUrl={ctaUrl}
        ctaButtonLabel={course.ctaButtonLabel}
        slug={slug}
      />

      {/* ── FAQ ── */}
      <CourseFAQSection items={course.faq ?? []} />

      {/* ── FINAL CTA ── */}
      <section className="crs-end">
        <div className="wrap rv">
          <p className="crs-end-t">
            {course.ctaText || `הצטרפ/י ל${course.title} וצא/י לדרך.`}
          </p>
          <CourseCta ctaUrl={ctaUrl} ctaButtonLabel={course.ctaButtonLabel} slug={slug} />
          <p className="crs-sign">
            <span className="hand">טל.</span>
          </p>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      {hasContactForm && (
        <section id="contact" className="crs-sec sage crs-form-sec" aria-labelledby="crs-contact-h">
          <div className="wrap">
            <div className="crs-head rv">
              <p className="eyebrow">צור קשר</p>
              <h2 id="crs-contact-h" className="h-l">
                השאירי <span className="hand">פרטים</span>
              </h2>
              <p className="lead">ואחזור אליך בהקדם לתיאום שיחת היכרות</p>
            </div>
            <div className="lead-wrap rv d1">
              <LeadForm tag={course.slug} status="קר" />
            </div>
          </div>
        </section>
      )}
      </>)}
    </main>
  )
}
