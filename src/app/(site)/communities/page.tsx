import type { Metadata } from 'next'
import Btn from '@/components/site/Btn'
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

const facebookGroups = [
  {
    title: 'קבוצת הנשים',
    subtitle: 'חיבור לגוף, מיניות ועצמאות נשית',
    description: 'קהילה נשית בטוחה ומחבקת שבה נתחבר יותר לעצמנו, לגוף שלנו ולמיניות שלנו. שיתוף, תמיכה וצמיחה יחד.',
    href: 'https://www.facebook.com/groups/220886165935825/',
    buttonText: 'הצטרפי לקבוצת הנשים',
  },
  {
    title: 'קבוצת הגברים',
    subtitle: 'חיבור לגבריות, מיניות ומערכות יחסים',
    description: 'קהילה גברית שבה נתחבר יותר לעצמנו, לגוף שלנו ולמיניות שלנו. שיתוף, תמיכה וצמיחה מתוך כוח ואותנטיות.',
    href: 'https://www.facebook.com/groups/1104647316547930/',
    buttonText: 'הצטרף לקבוצת הגברים',
  },
]

const whatsappGroups = [
  {
    title: 'תכנים | אירועים | מפגשים',
    tagline: 'קהילת הוואטסאפ',
    description: 'זו קהילה שנועדה ליצירת חיבור, שיח ושיתופים סביב עולמות של יחסים, זוגיות, מיניות והתפתחות אישית.',
    bullets: [
      'שיתופים על אירועים, סדנאות ומפגשים מהקהילה',
      'הזדמנויות לחיבורים ושיתופי פעולה',
      'הזמנות למפגשי אונליין',
      'מרחב לשיח מכבד, פתוח ובריא',
    ],
    href: 'https://chat.whatsapp.com/JkbCR2ofFuu5X0lAKBucX0',
    buttonText: 'הצטרפו לקבוצה',
    available: true,
  },
  {
    title: 'יחסים, זוגיות ואינטימיות בריאה',
    tagline: 'חינמיים ומתנות',
    description: 'הקהילה נועדה לאפשר לכם להעמיק, ללמוד ולקבל כלים משמעותיים לעולמות של זוגיות, חיבור רגשי, אינטימיות ומיניות בריאה.',
    bullets: [
      'תכנים חינמיים, מתנות וכלים פרקטיים',
      'הזמנות מוקדמות והטבות מיוחדות לסדנאות',
      'ידע איכותי מעולמות היחסים והמיניות',
      'עדכונים חשובים — בלי הצפה ובלי ספאם',
    ],
    href: 'https://chat.whatsapp.com/FPZYN0ApHYp2tlYXVasGdm',
    buttonText: 'הצטרפו לקבוצה',
    available: true,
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
      <section className="phero">
        <div className="wrap">
          <div className="copy">
            <p className="kicker rv">מתחברים ומתחברות</p>
            <h1 className="h-xl rv d1">קהילות</h1>
            <p className="lead rv d2">
              מעל ל-22,000 נשים וגברים שתומכים, נתמכים ולומדים המון — בחינם, ביחד
            </p>
            <div className="cm-cta rv d3">
              <Btn href="#facebook">קהילות הפייסבוק</Btn>
              <Btn href="#whatsapp" variant="ghost">קהילות הוואטסאפ</Btn>
            </div>
          </div>
          <div className="pic">
            <img data-fx="0.4" data-fy="0.25" src="/assets/img/big-158.webp" alt="מפגש קהילה של טל רומן — חיבוק קבוצתי" />
          </div>
        </div>
      </section>

      {/* Facebook */}
      <section className="cm-sec cm-fb" id="facebook">
        <div className="wrap">
          <div className="cm-head">
            <p className="cm-chip rv"><FacebookIcon /> קהילות הפייסבוק שלנו</p>
            <h2 className="h-l rv d1">
              {'קהילות מתחברים '}
              <span className="hand end">ומתחברות</span>
            </h2>
            <p className="lead rv d2">
              אני מזמינה אתכם להצטרף אלינו לקהילות מתחברים ומתחברות — הקהילות הכי שוות בפייסבוק לחיבור לעצמנו ובינינו!
            </p>
          </div>

          <div className="cm-how rv">
            <h3 className="h-m">איך אנו עושים זאת בקהילות?</h3>
            <ul className="cm-hearts">
              {HOW.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="cm-note">ועוד מלא פינות, שרשורים, מתנות, כלים, אירועים.. והכל בחינם!</p>
          </div>

          <div className="cm-grid">
            {facebookGroups.map((group, i) => (
              <article key={group.title} className={`cm-card rv d${i + 1}`}>
                <span className="ico"><FacebookIcon size={26} /></span>
                <h3>{group.title}</h3>
                <p className="sub">{group.subtitle}</p>
                <p className="desc">{group.description}</p>
                <Btn href={group.href} variant="red">{group.buttonText}</Btn>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp */}
      <section className="cm-sec cm-wa" id="whatsapp">
        <div className="wrap">
          <div className="cm-head">
            <p className="cm-chip rv"><WhatsAppIcon /> קהילות הוואטסאפ שלנו</p>
            <h2 className="h-l rv d1">
              {'הצטרפו לקבוצות '}
              <span className="hand end">הוואטסאפ</span>
            </h2>
            <p className="lead rv d2">קהילות ממוקדות ואיכותיות — ערך אמיתי, בלי הצפה ובלי ספאם</p>
          </div>

          <div className="cm-grid">
            {whatsappGroups.map((group, i) => (
              <article key={group.title} className={`cm-card rv d${i + 1}${group.available ? '' : ' off'}`}>
                <span className="ico"><WhatsAppIcon size={26} /></span>
                <p className="tag">{group.tagline}</p>
                <h3>{group.title}</h3>
                <p className="desc">{group.description}</p>
                <ul className="cm-hearts sm">
                  {group.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {group.available && group.href ? (
                  <Btn href={group.href}>{group.buttonText}</Btn>
                ) : (
                  <span className="cm-soon">{group.buttonText}</span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="cm-final">
        <div className="wrap">
          <img className="orn rv" src="/assets/img/heart.svg" alt="" aria-hidden="true" />
          <h2 className="h-m rv d1">שתי הקבוצות נפתחו בתקופת הקורונה</h2>
          <p className="rv d2">
            וכבר מעל 22,000 גברים ונשים תומכים, נתמכים ולומדים המון ביחד. בואו להצטרף אלינו!
          </p>
        </div>
      </section>
    </main>
  )
}
