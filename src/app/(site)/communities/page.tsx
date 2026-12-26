import type { Metadata } from 'next'
import '@/styles/pages/communities.css'

export const metadata: Metadata = {
  title: 'קהילות — טל רומן',
  description: 'הצטרפו לקהילות הפייסבוק והוואטסאפ של טל רומן — מעל 22,000 נשים וגברים שלומדים ומתחברים סביב מיניות, זוגיות ואינטימיות.',
  alternates: { canonical: 'https://www.talroman.com/communities' },
  openGraph: {
    title: 'קהילות — טל רומן',
    description: 'הצטרפו לקהילות הפייסבוק והוואטסאפ של טל רומן — מעל 22,000 נשים וגברים שלומדים ומתחברים סביב מיניות, זוגיות ואינטימיות.',
    url: 'https://www.talroman.com/communities',
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'קהילות — טל רומן',
    description: 'הצטרפו לקהילות הפייסבוק והוואטסאפ של טל רומן — מעל 22,000 נשים וגברים שלומדים ומתחברים סביב מיניות, זוגיות ואינטימיות.',
  },
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

// Tal 26.12 – redesign after her mockup: compact opening with the photo, the 22,000+ figure and both
// Facebook communities; WhatsApp groups on a sage band; no hearts, works for women and men alike.
const facebookGroups = [
  { title: 'קהילת מתחברים', who: 'לגברים', fbName: 'מתחברים - גברים מדברים מיניות, יחסים ושאר ירקות', members: '10.0K', cover: '/assets/img/community-men-v3.webp', href: 'https://www.facebook.com/groups/1104647316547930/' },
  { title: 'קהילת מתחברות', who: 'לנשים', fbName: 'מתחברות - נשים מתחברות לגוף, למיניות ולגברים', members: '12.0K', cover: '/assets/img/community-women-v3.webp', href: 'https://www.facebook.com/groups/220886165935825/' },
]

const whatsappGroups = [
  {
    title: 'תכנים, אירועים ומפגשים',
    waName: 'תכנים|אירועים|מפגשים 🌺',
    members: '120',
    shot: '/assets/img/wa-shot-events.webp',
    description: 'זו קהילה שנועדה ליצירת חיבור, שיח ושיתופים סביב עולמות של יחסים, זוגיות, מיניות והתפתחות אישית.',
    bullets: [
      'שיתופים על אירועים, סדנאות ומפגשים מהקהילה',
      'הזדמנויות לחיבורים ושיתופי פעולה',
      'הזמנות למפגשי אונליין',
      'מרחב לשיח מכבד, פתוח ובריא',
    ],
    href: 'https://chat.whatsapp.com/JkbCR2ofFuu5X0lAKBucX0',
  },
  {
    title: 'יחסים וזוגיות',
    waName: 'טל רומן - יחסים, זוגיות ואינטימיות בריאה ❤️ חינמיים ומתנות ❤️',
    members: '541',
    shot: '/assets/img/wa-shot-free.webp',
    badge: 'תכנים ומתנות ללא עלות',
    lead: 'קבוצה שמיועדת לקבלת תכנים ומתנות – ללא עלות ובמתנה',
    description: 'הקהילה נועדה לאפשר לכם להעמיק, ללמוד ולקבל כלים משמעותיים לעולמות של זוגיות, חיבור רגשי, אינטימיות ומיניות בריאה.',
    bullets: [
      'תכנים חינמיים, מתנות וכלים פרקטיים',
      'הזמנות מוקדמות והטבות מיוחדות לסדנאות',
      'ידע איכותי מעולמות היחסים והמיניות',
      'עדכונים חשובים — בלי הצפה ובלי ספאם',
    ],
    href: 'https://chat.whatsapp.com/FPZYN0ApHYp2tlYXVasGdm',
  },
]

const HOW = [
  'למידה על חיבור לגוף, מיניות ויחסים דרך מורים מובילים שמתנדבים ומעניקים מהידע שלהם כל שבוע',
  'שיתוף וקבלת תמיכה בכל הנושאים הכי מורכבים',
  'למידה מרתקת על המין השני דרך שיח בריא בין גברים ונשים',
  'היכרויות וחברויות עם נשים וגברים איכותיים — במפגשי זום מהנים ובעתיד גם פנים מול פנים',
]

export default function CommunitiesPage() {
  return (
    <main id="main" className="cm-page">
      <section className="cm-hero" id="facebook">
        <div className="wrap">
          <div className="cm-copy">
            <h1 className="cm-title rv">מתחברים ומתחברות</h1>
            <p className="cm-stat rv d1"><span dir="ltr">22,000+</span></p>
            <p className="cm-statline rv d1">נשים וגברים שלומדים, משתפים ותומכים זה בזה</p>
            <p className="cm-tag rv d2">מרחב לשיח פתוח, למידה וחיבור</p>
            <div className="cm-fb rv d3">
              {facebookGroups.map((g) => (
                <article key={g.title} className={`cm-box${'cover' in g ? ' has-cover' : ''}`}>
                  {'cover' in g && <img className="cm-cover" src={g.cover} alt={`כריכת ${g.title} בפייסבוק`} />}
                  <h2>{g.title}</h2>
                  <p>{g.who}</p>
                  <p className="cm-fbname">{g.fbName}</p>
                  <p className="cm-fbmeta">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10V8A5 5 0 0 0 7 8v2H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1Zm-8-2a3 3 0 0 1 6 0v2H9Z" /></svg>
                    קבוצה פרטית · <b>{g.members} חברים בקבוצה</b>
                  </p>
                  <a className="cm-btn fb" href={g.href} target="_blank" rel="noopener noreferrer">
                    <FacebookIcon size={20} /> לקהילה בפייסבוק
                  </a>
                </article>
              ))}
            </div>
          </div>
          <div className="cm-pic rv">
            <img data-fx="0.4" data-fy="0.25" src="/assets/img/big-158.webp" alt="מפגש קהילה של טל רומן — חיבוק קבוצתי" />
          </div>
        </div>
      </section>

      <section className="cm-wa" id="whatsapp">
        <div className="wrap">
          <h2 className="cm-h rv">קהילות הוואטסאפ</h2>
          {/* Tal 26.12 – each WhatsApp group: a small 3D phone with a real (anonymised) screenshot, explanation beside it */}
          <div className="cm-wa-rows">
            {whatsappGroups.map((g, i) => (
              <article key={g.title} className={`cm-wa-row r${i + 1}`}>
                <div className={`cm-phone p${i + 1} rv`}>
                  <img className="cm-shot" src={g.shot} alt={`צילום מסך מקבוצת הוואטסאפ ${g.waName}`} loading="lazy" />
                </div>
                <div className="cm-wa-text rv d1">
                  {'badge' in g && (
                    <p className="cm-free">
                      <svg className="cm-gift" viewBox="0 0 32 32" aria-hidden="true">
                        <g className="lid"><path d="M16 9c-2-4-7-5-7-1.6C9 9.5 12 10 16 10c4 0 7-.5 7-2.6C23 4 18 5 16 9Z" /><rect x="4" y="10" width="24" height="6" rx="1.5" /></g>
                        <rect className="body" x="6" y="16" width="20" height="13" rx="1.5" />
                        <rect className="rib" x="14.5" y="16" width="3" height="13" />
                      </svg>
                      {g.badge}
                    </p>
                  )}
                  <h3>{g.title}</h3>
                  <p className="cm-wa-meta"><WhatsAppIcon size={16} /> קבוצת וואטסאפ · {g.members} חברים</p>
                  {'lead' in g && <p className="cm-free-lead">{g.lead}</p>}
                  <p className="desc">{g.description}</p>
                  <ul className="cm-ticks">
                    {g.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <a className="cm-btn wa" href={g.href} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={20} /> הצטרפות לקבוצה
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-how">
        <div className="wrap">
          <h2 className="cm-h rv">איך אנו עושים זאת בקהילות?</h2>
          <ol className="cm-list">
            {HOW.map((t, i) => (
              <li key={t} className={`rv d${(i % 2) + 1}`}>{t}</li>
            ))}
          </ol>
          <p className="cm-note rv">ועוד מלא פינות, שרשורים, מתנות, כלים, אירועים.. והכל בחינם!</p>
          <p className="cm-close rv">
            שתי הקבוצות נפתחו בתקופת הקורונה, וכבר מעל 22,000 גברים ונשים תומכים, נתמכים ולומדים המון ביחד. בואו להצטרף אלינו!
          </p>
        </div>
      </section>
    </main>
  )
}
