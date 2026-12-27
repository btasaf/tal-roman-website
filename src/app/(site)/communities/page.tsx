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
  { title: 'קהילת מתחברים', who: 'לגברים', join: 'להצטרפות לקהילת מתחברים', memberWord: 'חברים', fbName: 'מתחברים - גברים מדברים מיניות, יחסים ושאר ירקות', members: '10,000', cover: '/assets/img/community-men-v3.webp', href: 'https://www.facebook.com/groups/1104647316547930/' },
  { title: 'קהילת מתחברות', who: 'לנשים', join: 'להצטרפות לקהילת מתחברות', memberWord: 'חברות', fbName: 'מתחברות - נשים מתחברות לגוף, למיניות ולגברים', members: '12,000', cover: '/assets/img/community-women-v3.webp', href: 'https://www.facebook.com/groups/220886165935825/' },
]

// Tal 26.12 – the line + highlight of each group are from her mockup
const whatsappGroups = [
  {
    title: 'תכנים, אירועים ומפגשים',
    members: '674',
    face: '/assets/img/wa-group-events.webp',
    badge: 'כל האירועים והמפגשים שלי',
    icon: 'calendar',
    text: 'כאן אפשר להתעדכן באירועים, סדנאות ומפגשים שאני מקיימת ובפרויקטים חדשים.',
    href: 'https://chat.whatsapp.com/JkbCR2ofFuu5X0lAKBucX0',
  },
  {
    title: 'טל רומן - יחסים, זוגיות ואינטימיות בריאה, חינמיים ומתנות',
    members: '541',
    face: '/assets/img/wa-group-free.webp',
    badge: 'תכנים והדרכות במתנה',
    icon: 'gift',
    text: 'לקבל ממני ידע, כלים והדרכות במתנה בנושאי מיניות, זוגיות ואינטימיות.',
    href: 'https://chat.whatsapp.com/FPZYN0ApHYp2tlYXVasGdm',
  },
]

function GiftIcon() {
  return (
    <svg className="cm-gift" viewBox="0 0 32 32" aria-hidden="true">
      <g className="lid"><path d="M16 9c-2-4-7-5-7-1.6C9 9.5 12 10 16 10c4 0 7-.5 7-2.6C23 4 18 5 16 9Z" /><rect x="4" y="10" width="24" height="6" rx="1.5" /></g>
      <rect className="body" x="6" y="16" width="20" height="13" rx="1.5" />
      <rect className="rib" x="14.5" y="16" width="3" height="13" />
    </svg>
  )
}

function PeopleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.8 2.6 2.5 3 5.2" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg className="cm-cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /><circle className="dot" cx="12" cy="15" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

function JoinBtn({ href }: { href: string }) {
  return (
    <a className="cm-btn wa" href={href} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon size={20} /> הצטרפות לקבוצה
    </a>
  )
}

export default function CommunitiesPage() {
  return (
    <main id="main" className="cm-page">
      {/* Tal 26.12 – after her mockup: round photo with a sweeping arc, text beside it, then Facebook,
          a soft wave into the WhatsApp band with two phones */}
      <section className="cm-hero">
        <div className="wrap">
          <div className="cm-copy">
            <h1 className="cm-title rv">בא לך להיות חלק מקהילה תומכת שבה אפשר לדבר על הכל?</h1>
            <p className="cm-sub-red rv d1">כי לפעמים כל מה שצריך זה מקום לדבר בו בחופשיות</p>
            <p className="cm-intro rv d2">יצרתי קהילות דיגיטליות שבהן כבר למעלה מ־22,000 נשים וגברים משתפים, מתייעצים, לומדים ותומכים זה בזה בכל מה שקשור למיניות, יחסים ואינטימיות.{' '}<span className="cm-u">וכל זה בלי להוציא שקל..</span></p>
            <p className="cm-hand rv d4"><span className="hand">אשמח לראות אותך בקהילה שלנו!</span></p>
          </div>
          <div className="cm-pic rv">
            <svg className="cm-arc" viewBox="0 0 200 200" aria-hidden="true">
              <path className="a1" d="M28 150A85 85 0 0 1 150 22" />
              <path className="a2" d="M178 70A85 85 0 0 1 60 182" />
            </svg>
            <img src="/assets/img/big-158.webp" alt="מפגש קהילה של טל רומן — חיבוק קבוצתי" />
          </div>
        </div>
      </section>

      <section className="cm-fbs" id="facebook">
        <div className="wrap">
          <h2 className="cm-lineh rv"><FacebookIcon size={30} /> קהילות הפייסבוק</h2>
          <div className="cm-fbgrid">
            {facebookGroups.map((g, i) => (
              <article key={g.title} className={`cm-fbg rv d${i + 1}`}>
                <p className="cm-who">{g.who}</p>
                <img className="cm-cover" src={g.cover} alt={`כריכת ${g.title} בפייסבוק`} loading="lazy" />
                <h3>{g.fbName}</h3>
                <p className="cm-fbmeta">קבוצה פרטית · <b>{g.members}</b> {g.memberWord} בקבוצה</p>
                <a className="cm-btn fb" href={g.href} target="_blank" rel="noopener noreferrer">
                  <FacebookIcon size={20} /> {g.join}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-was" id="whatsapp">
        <svg className="cm-wave top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C240 10 480 0 720 30s480 60 720 10V90H0Z" /></svg>
        <div className="wrap">
          <p className="cm-wa-hand rv"><span className="hand">ואם בא לך שנישאר בקשר גם בנייד...</span></p>
          <h2 className="cm-wa-h rv d1">קהילות הוואטסאפ שלי <WhatsAppIcon size={44} /></h2>
          <p className="cm-wsub rv d2">תכנים, מתנות ועדכונים על אירועים ומפגשים, ישירות אליך.</p>
          <div className="cm-phones2">
            {whatsappGroups.map((g, i) => (
              <article key={g.title} className={`cm-ph rv d${i + 1}`}>
                <span className="cm-ph-btns" aria-hidden="true" />
                <div className="cm-ph-screen">
                  <div className="cm-ph-status" aria-hidden="true">
                    <span>10:24</span>
                    <i className="sig" /><i className="wifi" /><i className="bat" />
                  </div>
                  <span className="cm-ph-wa"><WhatsAppIcon size={28} /></span>
                  <h3>{g.title}</h3>
                  <img className="cm-ph-face" src={g.face} alt={`תמונת הקבוצה ${g.title}`} loading="lazy" />
                  <p className="cm-ph-meta"><PeopleIcon /> <b>{g.members}</b> <b>חברים</b></p>
                  <p className={`cm-pill ${g.icon}`}>{g.icon === 'gift' ? <GiftIcon /> : <CalendarIcon />}{g.badge}</p>
                  <p className="cm-ph-desc">{g.text}</p>
                  <JoinBtn href={g.href} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
