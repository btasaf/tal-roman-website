import CourseCta from './CourseCta'

interface Props {
  price?: string
  location?: string
  cancellationPolicy?: string
  ctaText?: string
  ctaUrl?: string
  ctaButtonLabel?: string
  slug: string
}

// The offer block on bordeaux (.ty-offer from the thanks page).
export default function CoursePricingSection({ price, location, cancellationPolicy, ctaText, ctaUrl, ctaButtonLabel, slug }: Props) {
  if (!price && !location && !ctaText) return null

  const details = [location, cancellationPolicy].filter(Boolean) as string[]

  return (
    <section className="ty-offer crs-offer" aria-labelledby="crs-price-h">
      <div className="wrap ty-ogrid">
        <h2 id="crs-price-h" className="rv">
          מחיר ופרטים
        </h2>
        <div className="crs-otext rv d1">
          {price && <p className={`ty-price${price.length > 14 ? ' long' : ''}`}>{price}</p>}
          {details.length > 0 && (
            <ul className="crs-facts">
              {details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          )}
          {ctaText && <p className="crs-cta-text">{ctaText}</p>}
          <CourseCta ctaUrl={ctaUrl} ctaButtonLabel={ctaButtonLabel} slug={slug} variant="copper" />
        </div>
      </div>
    </section>
  )
}
