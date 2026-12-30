import type { Metadata } from 'next'
import Link from 'next/link'
import TrackPayClicks from '@/components/site/TrackPayClicks'
import { fetchCourses } from '@/lib/queries'

// The thank-you + offer page after a free guide (designer's /thanks). Not in the menu, not indexed.
// ?c=women|men|tantra|talk picks the course the main "טל, אני בפנים" buttons sell (default: women).
export const metadata: Metadata = {
  title: 'תודה',
  robots: { index: false, follow: false },
}

const COURSES = {
  women: { slug: 'what-woman-wants' },
  men: { slug: 'what-man-wants' },
  tantra: { slug: 'two-for-tantra' },
  talk: { slug: 'talk-me-into-it' },
} as const
type CourseKey = keyof typeof COURSES

export default async function ThanksPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams
  const main: CourseKey = c && c in COURSES ? (c as CourseKey) : 'women'
  const courses = await fetchCourses().catch(() => [])
  const pay = Object.fromEntries(
    (Object.keys(COURSES) as CourseKey[]).map(k => {
      const course = courses.find(x => x.slug === COURSES[k].slug)
      return [k, course?.purchaseUrl || `/courses/${COURSES[k].slug}`]
    }),
  ) as Record<CourseKey, string>

  return (
    <main id="main" className="ty">
      <TrackPayClicks />
        <section className="ty2">
          <div className="ty2-pic">
            <img src="/assets/img/big-671.webp" alt="טל רומן" fetchPriority="high" />
          </div>
          <div className="ty2-copy">
            <h1 className="rv">
              {"איזה כיף שצפית בהדרכה שלי! "}
              <img className="ty2-heart" src="/assets/img/heart.svg" alt="" aria-hidden="true" />
            </h1>
            <p className="ty2-lead rv d1">מקווה שגילית משהו חדש, קיבלת רעיון שמתחשק לך לנסות, ובעיקר שנפתח לך התיאבון לעוד.</p>
            <p className="ty2-soft rv d1">
              חשוב לי שהידע שאני מעניקה יגיע לכמה שיותר אנשים, ואני שמחה על ההזדמנות לתת לך משהו טוב לקחת לחיים - בין אם ההיכרות שלנו מסתכמת בהדרכה הזו ובין אם מתחשק לך להמשיך לגלות איתי עוד.
            </p>
            <p className="ty2-div rv d2">
              <span>אם ההדרכה עוררה בך חשק להמשיך,</span>
            </p>
            <p className="ty2-big rv d2">
              <span>
                אשמח ללוות אותך עם המון כלים וטכניקות חדשות שיעזרו לך להכניס יותר תשוקה, עונג וחיבור לחיים האינטימיים ולזוגיות.
              </span>
            </p>
            <div className="ty2-deal rv d3">
              <p className="ty2-price">
                {"הקורס המלא מחכה לך במחיר מיוחד של "}
                <b>
                  {"__ "}
                  <small>₪</small>
                </b>
              </p>
              <p className="ty2-excl">הטבה בלעדית שאני שומרת רק למי שסיימו לצפות בהדרכה במתנה, כמוך.</p>
              <a className="btn red pay" href={pay[main]} data-pay={COURSES[main].slug} target="_blank" rel="noopener noreferrer">
                <span className="lbl" data-t="טל, אני בפנים"><span>טל, אני בפנים</span></span>
                <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M20 12H4m6-6-6 6 6 6" />
                </svg>
              </a>
              <p className="ty2-one">לחיצה אחת וכל הפרקים נפתחים בפניך לצפייה חופשית</p>
            </div>
            <a className="ty2-more rv d4" href="#more">
              {"הנה הצצה להמשך התהליך "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 4v16m-6-6 6 6 6-6" />
              </svg>
            </a>
          </div>
        </section>
        <section className="ty-more" id="more">
          <div className="wrap">
            <div className="ty-mhead rv">
              <h2 className="h-l">יש עוד הרבה דברים טובים לגלות</h2>
              <p className="lead">
                בפרקים הבאים אציג לך כלים ותרגילים נוספים שפותחים עולם שלם של אפשרויות, התנסויות, משחקיות ועונג – בדרכים ובקצב שמתאימים לך.
              </p>
              <p className="ty-peek">מתחשק לך לגלות כמה טוב עוד יכול להיות? הנה הצצה להמשך התהליך:</p>
            </div>
            <div>
              <article className="ty-course rv" data-c="women">
                <div className="ty-chead">
                  <span className="ty-cimg">
                    <img src="/assets/img/course-ww-banner.webp" alt="" loading="lazy" />
                  </span>
                  <h3>
                    <span>לקורס:</span>
                    {" מה נשים באמת רוצות במיטה"}
                  </h3>
                </div>
                <ul className="ty-list">
                  <li>תלמד איך להיות המאהב שאתה יודע שאתה יכול להיות: קשוב, סוחף ובטוח בעצמך</li>
                  <li>תגלה איך לעורר בה תשוקה ולבנות ציפייה למפגש איתך, עוד לפני שנכנסים למיטה</li>
                  <li>תדע איך לבטא את הרצונות שלך ולהבין מה נעים לה, בדרך שמעמיקה את החיבור ביניכם</li>
                  <li>תכיר נקודות עונג וטכניקות מגע שיובילו אותה לשיאים חדשים ונפלאים</li>
                  <li>תדע איך לשדרג את האינטימיות ביניכם, להגביר את ההנאה ולהוסיף משחקיות ותשוקה</li>
                  <li>תראה בדיוק איך עושים את זה - עם הדגמות מעשיות על דוגמנית ללא עירום</li>
                  <li>תרכוש כלים לעיכוב השפיכה ולהארכת מעשה האהבה, כדי ששניכם תוכלו ליהנות יותר ולאורך זמן.</li>
                </ul>
                <div className="ty-extra">
                  <p>
                    רכישת הקורס כוללת גם הזמנה לקבוצת ווצאפ סגורה ודיסקרטית, שבה תוכל לשאול שאלות על תכני הקורס. תוכל לבחור אם להצטרף אליה או לא, להיות פעיל או רק קורא שקט :)
                  </p>
                  <p>מה שצפית עכשיו זה רק הפרק הראשון ויש עוד הרבה המשך – ממש אפשר להמשיך את מה שכבר התחלתם.</p>
                </div>
                <div className="ty-info">
                  <p>עוד פרטים לפני שממשיכים?</p>
                  <div className="ty-btns">
                    <Link className="btn ghost" href={`/courses/${COURSES.women.slug}`} data-info="">
                      <span className="lbl" data-t="מידע מלא על הקורס נמצא כאן"><span>מידע מלא על הקורס נמצא כאן</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </Link>
                    <a className="btn red pay ty-buy" href={pay.women} data-pay={COURSES.women.slug} target="_blank" rel="noopener noreferrer">
                      <span className="lbl" data-t="לרכישת הקורס"><span>לרכישת הקורס</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
              <article className="ty-course rv" data-c="men">
                <div className="ty-chead">
                  <span className="ty-cimg">
                    <img src="/assets/img/course-mw-banner.webp" alt="" loading="lazy" />
                  </span>
                  <h3>
                    <span>לקורס:</span>
                    {" מה גברים באמת רוצים במיטה"}
                  </h3>
                </div>
                <ul className="ty-list">
                  <li>תלמדי איך לכוון אותו להיות המאהב שאת רוצה: קשוב, נוכח ומדויק יותר עבורך</li>
                  <li>תגלי מה מדליק אותו, מה מקרב אותו רגשית ואיך לעזור לו להיפתח אלייך</li>
                  <li>תדעי איך לבטא את הרצונות שלך כך שיבין מה נעים לך, מה פחות ואיך לעשות לך טוב</li>
                  <li>תכירי נקודות עונג בגוף שלו וטכניקות מגע שיפתחו בפניכם אפשרויות חדשות של תשוקה והנאה</li>
                  <li>תלמדי איך להטריף אותו מעונג בדרך שמתאימה גם לקצב, לצרכים ולגוף שלך</li>
                  <li>תראי בדיוק איך עושים את זה - עם הדגמות מעשיות על דוגמן ללא עירום</li>
                  <li>תרכשי כלים שיעזרו לו לעכב שפיכה, לחוות מולטי־אורגזמה ולהאריך את ההנאה המשותפת</li>
                </ul>
                <div className="ty-info">
                  <p>עוד פרטים לפני שממשיכים?</p>
                  <div className="ty-btns">
                    <Link className="btn ghost" href={`/courses/${COURSES.men.slug}`} data-info="">
                      <span className="lbl" data-t="מידע מלא על הקורס נמצא כאן"><span>מידע מלא על הקורס נמצא כאן</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </Link>
                    <a className="btn red pay ty-buy" href={pay.men} data-pay={COURSES.men.slug} target="_blank" rel="noopener noreferrer">
                      <span className="lbl" data-t="לרכישת הקורס"><span>לרכישת הקורס</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
              <article className="ty-course rv" data-c="tantra">
                <div className="ty-chead">
                  <span className="ty-cimg">
                    <img src="/assets/img/tantra.webp" alt="" loading="lazy" />
                  </span>
                  <h3>
                    <span>לקורס:</span>
                    {" שניים לטנטרה"}
                  </h3>
                </div>
                <ul className="ty-list">
                  <li>
                    תגלו איך להכניס את הטנטרה למיטה שלכם, עם תרגולים וטקסים שיהפכו ערב בבית לחוויה זוגית מלהיבה
                  </li>
                  <li>תלמדו איך לבטא רצונות, צרכים וגבולות, ולהרגיש חופשיים יותר לבקש ולהראות מה נעים לכם</li>
                  <li>תכירו נקודות עונג בגוף הנשי והגברי ודרכים להעמיק ולהרחיב את ההנאה</li>
                  <li>תגלו איך להפוך מגע מוכר למפגש מרגש דרך נוכחות, הקשבה וחיבור</li>
                  <li>
                    תכירו את מרכזי האנרגיה בגישה הטנטרית ותלמדו לעבוד עם עוררות כדי להרחיב את התחושות והעונג בגוף
                  </li>
                  <li>
                    תדעו איך לצאת מהאוטומט, להפתיע זה את זו ולהכניס משחקיות ותשוקה לאינטימיות שלכם — עם משחקים ומשימות זוגיות
                  </li>
                </ul>
                <div className="ty-info">
                  <p>עוד פרטים לפני שממשיכים?</p>
                  <div className="ty-btns">
                    <Link className="btn ghost" href={`/courses/${COURSES.tantra.slug}`} data-info="">
                      <span className="lbl" data-t="מידע מלא על הקורס נמצא כאן"><span>מידע מלא על הקורס נמצא כאן</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </Link>
                    <a className="btn red pay ty-buy" href={pay.tantra} data-pay={COURSES.tantra.slug} target="_blank" rel="noopener noreferrer">
                      <span className="lbl" data-t="לרכישת הקורס"><span>לרכישת הקורס</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
              <article className="ty-course rv" data-c="talk">
                <div className="ty-chead">
                  <span className="ty-cimg">
                    <img src="/assets/img/course-talk-ear.webp" alt="" loading="lazy" />
                  </span>
                  <h3>
                    <span>לקורס:</span>
                    {" צופן השיח האינטימי"}
                  </h3>
                </div>
                <ul className="ty-list">
                  <li>תגלו איך מילים, טון וקול יכולים להצית את התשוקה ולהפוך כל מפגש לחושני ומפתה הרבה יותר</li>
                  <li>תלמדו להעניק מחמאות שמייצרות חיבור אמיתי ונותנות לצד השני להרגיש נחשק</li>
                  <li>תדעו איך לדבר בסקס במילים מגרות שמעצימות את ההנאה</li>
                  <li>תגלו איך להכניס משחקי שליטה מילוליים למיטה, גם אם זו ההתנסות הראשונה שלכם</li>
                  <li>תלמדו איך להתנסות ב&quot;דיבור מלוכלך&quot; בדרך מחוברת, בטוחה ואותנטית שמרגישה שלכם</li>
                  <li>תדעו איך להקשיב, להגיב ולבנות יחד דינמיקה אינטימית מרגשת</li>
                  <li>
                    תרכשו כלים להכניס יותר חיזור, משחקיות וריגוש ליומיום ולמיטה - עם הסברים ותרגולים זוגיים בכל פרק
                  </li>
                </ul>
                <div className="ty-info">
                  <p>עוד פרטים לפני שממשיכים?</p>
                  <div className="ty-btns">
                    <Link className="btn ghost" href={`/courses/${COURSES.talk.slug}`} data-info="">
                      <span className="lbl" data-t="מידע מלא על הקורס נמצא כאן"><span>מידע מלא על הקורס נמצא כאן</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </Link>
                    <a className="btn red pay ty-buy" href={pay.talk} data-pay={COURSES.talk.slug} target="_blank" rel="noopener noreferrer">
                      <span className="lbl" data-t="לרכישת הקורס"><span>לרכישת הקורס</span></span>
                      <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="ty-end">
          <div className="wrap rv">
            <a className="btn red pay" href={pay[main]} data-pay={COURSES[main].slug} target="_blank" rel="noopener noreferrer">
              <span className="lbl" data-t="טל, אני בפנים"><span>טל, אני בפנים</span></span>
              <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20 12H4m6-6-6 6 6 6" />
              </svg>
            </a>
            <p className="ty-sign">
              <span>כל הטוב עוד לפניך, וזו הבטחה.</span>
              <span>מקווה שנתראה ממש בקרוב,</span>
              <span className="hand">טל.</span>
            </p>
          </div>
        </section>
    </main>
  )
}
