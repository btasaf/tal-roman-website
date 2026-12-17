// Sanity items sometimes start with their own bullet (✨, •, -). The heart is the marker here.
const stripBullet = (t: string) => t.replace(/^[\s\p{Extended_Pictographic}\uFE0F\u2022\-–*]+/u, '')

interface Props {
  items: string[]
  title?: string
  hand?: string
}

// "What we'll learn" – the thanks-page course card (.ty-course) with heart bullets.
export default function CourseLearnSection({ items, title = 'מה נלמד', hand = 'יחד?' }: Props) {
  if (items.length === 0) return null

  return (
    <section className="crs-sec rose" aria-labelledby="crs-learn-h">
      <div className="wrap">
        <div className="crs-head rv">
          <h2 id="crs-learn-h" className="h-l">
            {title} <span className="hand">{hand}</span>
          </h2>
        </div>
        <div className="ty-course crs-card rv d1">
          <ul className="ty-list">
            {items.map((item, i) => (
              <li key={i}>{stripBullet(item)}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
