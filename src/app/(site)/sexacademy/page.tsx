import type { Metadata } from 'next'
import Link from 'next/link'
import Typewriter from '@/components/site/Typewriter'

const TITLE = 'SexAcademy – הקורסים של טל רומן'
const DESC = 'המקום ללמוד, לדעת ולגלות הכל על המיניות שלך (ושל מי שאיתך) – צעד אחר צעד, בפרטיות מוחלטת ותמיד בקצב שלך.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | טל רומן` },
  description: DESC,
  alternates: { canonical: 'https://www.talroman.com/sexacademy' },
  openGraph: { title: TITLE, description: DESC, url: 'https://www.talroman.com/sexacademy', locale: 'he_IL', type: 'website', images: ['/assets/img/wide-cut.webp'] },
}

export default function SexAcademyPage() {
  return (
    <main id="main">
        <section className="shero">
          <span className="vert" aria-hidden="true">טל רומן | מנטורית ליחסים ואינטימיות בריאה</span>
          <div className="sphoto rv">
            <span className="glow2" aria-hidden="true"></span>
            <img className="haze" src="/assets/img/wide-haze.webp" alt="" aria-hidden="true" />
            <img className="cut wide" src="/assets/img/wide-cut.webp" alt="טל רומן" fetchPriority="high" />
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
          </div>
        </section>
        <section>
          <div className="wrap acad-grid">
            <Link className="ccard rv d1" href="/courses/what-woman-wants">
              <div className="img reveal-img">
                <img data-fx="0.5" data-fy="0.12" src="/assets/img/course-women.webp" alt="" loading="lazy" />
                <span className="n">01</span>
              </div>
              <div className="body">
                <div>
                  <h3>מה נשים *באמת* רוצות במיטה?</h3>
                  <p>
                    לגברים ששואפים להוביל את האישה שאיתם לעונג שהיא לא חוותה מעולם, ולהרגיש נחשקים ומוערכים כמו שמגיע להם
                  </p>
                </div>
                <span className="go">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </span>
              </div>
            </Link>
            <Link className="ccard rv d2" href="/courses/two-for-tantra">
              <div className="img reveal-img">
                <img data-fx="0.487" data-fy="0.349" src="/assets/img/tantra.webp" alt="" loading="lazy" />
                <span className="n">02</span>
              </div>
              <div className="body">
                <div>
                  <h3>שניים לטנטרה</h3>
                  <p>לזוגות שרוצים לקחת את האינטימיות ביניהם לשלב הבא</p>
                </div>
                <span className="go">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </span>
              </div>
            </Link>
            <Link className="ccard rv d1" href="/courses/talk-me-into-it">
              <div className="img reveal-img">
                <img data-fx="0.395" data-fy="0.29" src="/assets/img/course-talk.webp" alt="" loading="lazy" />
                <span className="n">03</span>
              </div>
              <div className="body">
                <div>
                  <h3>TALK ME INTO IT – צופן השיח האינטימי</h3>
                  <p>
                    הקורס שילמד אתכם להשתמש במילים, בטון ובקול כדי לעורר תשוקה ולהכניס עוד משחק ועונג למיטה, בקלות ובמהירות.
                  </p>
                </div>
                <span className="go">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </span>
              </div>
            </Link>
            <Link className="ccard rv d2" href="/courses/what-man-wants">
              <div className="img reveal-img">
                <img data-fx="0.36" data-fy="0.339" src="/assets/img/course-men.webp" alt="" loading="lazy" />
                <span className="n">04</span>
              </div>
              <div className="body">
                <div>
                  <h3>מה גברים רוצים במיטה?</h3>
                  <p>לנשים שרוצות לסחוף אותו, להעצים את התשוקה ביחד ולגרום לו להיפתח אליהן יותר</p>
                </div>
                <span className="go">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </section>
    </main>
  )
}
