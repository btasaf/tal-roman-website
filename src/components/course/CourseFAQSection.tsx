interface FAQItem {
  question: string
  answer: string
}

interface Props {
  items: FAQItem[]
  className?: string
}

// Native <details> accordion – keyboard and screen-reader friendly without JS.
export default function CourseFAQSection({ items, className = 'paper' }: Props) {
  if (items.length === 0) return null

  return (
    <section className={`crs-sec ${className}`} aria-labelledby="crs-faq-h">
      <div className="wrap">
        <div className="crs-head rv">
          <h2 id="crs-faq-h" className="h-l">
            שאלות <span className="hand">ותשובות</span>
          </h2>
        </div>
        <div className="crs-faq">
          {items.map((item, i) => (
            <details key={i} className="rv">
              <summary>
                <span>{item.question}</span>
                <i aria-hidden="true" />
              </summary>
              <p className="ans">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
