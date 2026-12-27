import '@/styles/pages/ww-hero.css'

// Opening screen of the "מה נשים באמת רוצות במיטה" sales page, as Tal approved it on 26.12.2026:
// the couple photo melting into bordeaux, a twinkling string of fairy lights, "באמת" shimmering,
// and the 4 promises gliding along the bottom. Copy is Tal's, word for word.

// fairy-light string: the wire sags between bulbs, bulbs hang on it
const wireY = (t: number) => 40 + Math.sin(t * Math.PI * 1.6) * 110 + t * 20
const BULBS = Array.from({ length: 22 }, (_, k) => [-20 + (k / 21) * 1480, wireY(k / 21) + 6] as const)
const WIRE = 'M' + Array.from({ length: 121 }, (_, i) => {
  const t = i / 120, seg = (t * 21) % 1
  return `${(-20 + t * 1480).toFixed(1)} ${(wireY(t) + Math.sin(seg * Math.PI) * 10 - 2).toFixed(1)}`
}).join(' L')
const FEATS = [
  { t: 'הכל מודרך', d: 'הסברים והדגמות שמלווים אותך צעד אחר צעד', i: <path d="M4 19V5a1 1 0 0 1 1-1h6v15H5a1 1 0 0 0-1 1Zm16 0V5a1 1 0 0 0-1-1h-6v15h6a1 1 0 0 1 1 1Z" /> },
  { t: 'קליל ויעיל', d: 'סרטונים קצרים ופרקטיים עד כ-12 דקות לכל פרק, קלים ומהנים ליישום', i: <><circle cx="12" cy="12" r="8.5" /><path d="M10.5 9v6l4.5-3z" fill="currentColor" /></> },
  { t: 'בפרטיות מלאה', d: 'צפייה נוחה מכל מקום שנוח לך, בתנאים שהכי מתאימים לך', i: <><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></> },
  { t: 'לבד או ביחד', d: 'בעצמך, עם הפרטנרית, וגם בקבוצת ווצאפ ייעודית', i: <><circle cx="8.5" cy="8" r="3" /><circle cx="15.5" cy="8" r="3" /><path d="M3 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M11 19c.6-3 2.3-5 4.5-5 2.7 0 4.9 2 5.5 5" /></> },
]
export default function WwHero({ cta }: { cta: React.ReactNode }) {
  return (
    <section className="op op3 op3-c">
      <div className="op3-embers" aria-hidden="true">
        {Array.from({ length: 18 }, (_, k) => <i key={k} style={{ '--k': k } as React.CSSProperties} />)}
      </div>
      <div className="op3-frame" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/img/ww-couple.webp" alt="" fetchPriority="high" />
      </div>
      <svg className="op3-lights" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path d={WIRE} />
        {BULBS.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="5" style={{ '--k': k } as React.CSSProperties} />)}
      </svg>
      <div className="op3-copy">
        <p className="op-kick">קורס דיגיטלי לגברים</p>
        <h1 className="op-t"><span>מה נשים <em className="op3-real">באמת<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M196 10C120 2 50 4 4 14" /></svg></em></span><span>רוצות במיטה</span></h1>
        <p className="op-lead">
          איך לסחוף את הפרטנרית שלך כך שהיא תרצה ממך עוד ועוד!<br />כולל הדרכה מעשית על דוגמנית (ללא עירום) והסברים פשוטים ויעילים לאינטימיות שמענגת את שניכם.
        </p>
        <div className="op-buy">{cta}</div>
      </div>
      <div className="op3-strip">
          <ul className="op3-feats">
            {[...FEATS, ...FEATS].map((f, k) => (
              <li key={k} aria-hidden={k >= FEATS.length || undefined} style={{ '--k': k % FEATS.length } as React.CSSProperties}>
                <i className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{f.i}</svg></i>
                <div><b>{f.t}</b><span>{f.d}</span></div>
              </li>
            ))}
          </ul>
      </div>
    </section>
  )
}
