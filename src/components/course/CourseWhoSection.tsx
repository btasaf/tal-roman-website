interface Props {
  items: string[]
}

export default function CourseWhoSection({ items }: Props) {
  if (items.length === 0) return null

  return (
    <section className="crs-sec sage" aria-labelledby="crs-who-h">
      <div className="wrap">
        <div className="crs-head rv">
          <h2 id="crs-who-h" className="h-l">
            למי זה <span className="hand">מתאים?</span>
          </h2>
        </div>
        <ul className="crs-who">
          {items.map((item, i) => (
            <li key={i} className={`rv d${(i % 4) + 1}`}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
