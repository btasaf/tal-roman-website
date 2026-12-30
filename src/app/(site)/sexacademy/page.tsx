import type { Metadata } from 'next'
import Link from 'next/link'
import Typewriter from '@/components/site/Typewriter'
import AcademyCourses, { type AcademyCourse } from '@/components/site/AcademyCourses'

const TITLE = 'SexAcademy – הקורסים של טל רומן'
const DESC = 'המקום ללמוד, לדעת ולגלות הכל על המיניות שלך (ושל מי שאיתך) – צעד אחר צעד, בפרטיות מוחלטת ותמיד בקצב שלך.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | טל רומן` },
  description: DESC,
  alternates: { canonical: 'https://www.talroman.com/sexacademy' },
  openGraph: { title: TITLE, description: DESC, url: 'https://www.talroman.com/sexacademy', locale: 'he_IL', type: 'website', images: ['/assets/img/wide-cut.webp'] },
}

// Tal 26.12 – courses with their filter tags (see AcademyCourses)
const COURSES: AcademyCourse[] = [
  { href: '/courses/what-woman-wants', tags: ['digital', 'men'], img: '/assets/img/course-ww-banner.webp', fx: '0.5', fy: '0', title: 'מה נשים *באמת* רוצות במיטה?', text: 'לגברים ששואפים להוביל את האישה שאיתם לעונג שהיא לא חוותה מעולם, ולהרגיש נחשקים ומוערכים כמו שמגיע להם' },
  { href: '/courses/two-for-tantra', tags: ['digital', 'couples'], img: '/assets/img/tantra.webp', fx: '0.487', fy: '0.349', title: 'שניים לטנטרה', text: 'לזוגות שרוצים לקחת את האינטימיות ביניהם לשלב הבא' },
  { href: '/courses/talk-me-into-it', tags: ['digital', 'women', 'men', 'couples'], img: '/assets/img/course-talk-ear.webp', fx: '0.45', fy: '0.52', title: 'TALK ME INTO IT – צופן השיח האינטימי', text: 'הקורס שילמד אתכם להשתמש במילים, בטון ובקול כדי לעורר תשוקה ולהכניס עוד משחק ועונג למיטה, בקלות ובמהירות.' },
  { href: '/courses/what-man-wants', tags: ['digital', 'women'], img: '/assets/img/course-mw-banner.webp', fx: '0.5', fy: '0.4', title: 'מה גברים באמת רוצים במיטה?', text: 'לנשים שרוצות לסחוף אותו, להעצים את התשוקה ביחד ולגרום לו להיפתח אליהן יותר' },
  { href: '/courses/personal-tantra', tags: ['physical', 'couples', 'personal'], img: 'https://cdn.sanity.io/images/f2dms55f/production/0256cbe4e89c738f88c0fc6590bda3da4dde6389-1280x853.jpg?w=900&fm=webp', fx: '0.5', fy: '0.4', title: 'סדנת טנטרה פרטית לזוגות', text: 'סדנה ייחודית שנועדה להעצים את העונג, התקשורת והחיבור הזוגי באופן חוויתי, אינטימי ומרגש' },
  { href: '/personal-coaching', tags: ['physical', 'digital', 'personal', 'women', 'men', 'couples'], img: '/assets/img/coaching-tal-wide.webp', fx: '0.5', fy: '0.3', title: 'ליווי אישי', text: 'ליווי רגשי אישי ומקצועי בנושא מיניות, אינטימיות ויחסים — תהליך מעמיק במרחב בטוח ולא שיפוטי' },
]

export default function SexAcademyPage() {
  return (
    <main id="main">
        <section className="shero">
          <span className="vert" aria-hidden="true">טל רומן | מנטורית ליחסים ואינטימיות בריאה</span>
          <div className="sphoto rv">
            <span className="glow2" aria-hidden="true"></span>
            <img className="haze" src="/assets/img/sa-haze.webp" alt="" aria-hidden="true" />
            <img className="cut wide" src="/assets/img/sa-cut.webp?v=7" alt="טל רומן" fetchPriority="high" />
            <span className="badge3">
              <img className="pop" src="/assets/img/logo-art.webp" alt="" />
            </span>
          </div>
          <div className="scopy">
            <Typewriter className="rv" text="כל הדברים הטובים באמת." />
            <h1 className="h-xl sx rv d1" dir="ltr" aria-label="SexAcademy">
              <span className="sx-s">Sex</span>
              <span className="sx-a">
                A
                <i className="gcap" aria-hidden="true">
                  <svg viewBox="0 0 100 74">
                    <defs>
                      <linearGradient id="capg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#F0BE93" />
                        <stop offset=".55" stopColor="#D2693C" />
                        <stop offset="1" stopColor="#9E3B2A" />
                      </linearGradient>
                    </defs>
                    <path d="M27 33v15c0 8 46 8 46 0V33" fill="#6E2A35" />
                    <path d="M50 6 97 25 50 44 3 25z" fill="url(#capg)" />
                    <path d="M50 6 97 25 50 44 3 25z" fill="none" stroke="#FAF5EF" strokeOpacity=".5" strokeWidth=".8" />
                    <path d="M50 25 86 30" stroke="#E3A56F" strokeWidth="1.6" strokeLinecap="round" />
                    <circle cx="50" cy="25" r="3" fill="#FAF5EF" />
                    <g className="tas">
                      <path d="M86 30v20" stroke="#E3A56F" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M82.5 49h7l1.5 13h-10z" fill="#E3A56F" />
                    </g>
                  </svg>
                </i>
              </span>
              <span className="sx-r">cademy</span>
            </h1>
            <p className="sub rv d2">
              {"המקום ללמוד, לדעת ולגלות הכל על המיניות שלך "}
              <span className="pr">(</span>
              ושל מי שאיתך
              <span className="pr">)</span>
            </p>
            <p className="lead rv d3">
              מה מדליק אותך? מה עושה טוב למי שאיתך? וכמה דרכים קיימות ליהנות ביחד? כאן הסקרנות, הרצונות וגם האתגרים האינטימיים שלך מקבלים הכוונה - צעד אחר צעד, בפרטיות מוחלטת ותמיד בקצב שלך.
            </p>
            {/* Tal 26.12 – bridge line, visible in the opening screen just under the text box */}
            <p className="acad-ask rv d4">
              <span className="acad-ask-q">ועכשיו רק שאלה אחת..</span>{' '}
              <span className="acad-ask-hand">מאיפה בא לך להתחיל? :)</span>
            </p>
          </div>
        </section>
        <section className="acad-list">
          <AcademyCourses courses={COURSES} />
        </section>
    </main>
  )
}
