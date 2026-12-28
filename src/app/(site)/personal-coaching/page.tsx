import type { Metadata } from 'next'
import Btn from '@/components/site/Btn'
import LeadForm from '@/components/course/LeadForm'
import CourseTestimonials from '@/components/course/CourseTestimonials'
import CourseLearnSection from '@/components/course/CourseLearnSection'
import CourseWhoSection from '@/components/course/CourseWhoSection'
import CourseFAQSection from '@/components/course/CourseFAQSection'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd'
import { fetchTestimonials } from '@/lib/queries'
import '@/styles/pages/course.css'

export const metadata: Metadata = {
  title: 'ליווי אישי — טל רומן',
  description: 'ליווי רגשי אישי ומקצועי בנושא מיניות, אינטימיות ויחסים — תהליך מעמיק עם טל רומן במרחב בטוח ולא שיפוטי.',
  alternates: { canonical: 'https://www.talroman.com/personal-coaching' },
  openGraph: {
    title: 'ליווי אישי — טל רומן',
    description: 'ליווי רגשי אישי ומקצועי בנושא מיניות, אינטימיות ויחסים — תהליך מעמיק עם טל רומן במרחב בטוח ולא שיפוטי.',
    url: 'https://www.talroman.com/personal-coaching',
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ליווי אישי — טל רומן',
    description: 'ליווי רגשי אישי ומקצועי בנושא מיניות, אינטימיות ויחסים — תהליך מעמיק עם טל רומן במרחב בטוח ולא שיפוטי.',
  },
}

const learnItems = [
  'ליצור שינוי שמתרחב מהמיניות והאינטימיות אל הזוגיות, היחסים ואיכות החיים כולה.',
  'איך לאפשר לעצמך לחיות את המיניות ואת החיים שאת מדמיינת לעצמך, מתוך חופש, בחירה וחיבור אמיתי לעצמך.',
  'לעבוד בעדינות ובמקצועיות עם קשיים וכאבים רגשיים ופיזיים במיניות, מתוך חיבור לגוף ולרגש.',
  'לבנות ביטחון עצמי, נוכחות ואהבה עצמית, גם במרחב המיני וגם ביומיום.',
  'לפתח חיבור והקשבה לגוף, לרצונות ולצרכים שלך, ולפעול מתוכם בצורה בטוחה ומודעת.',
  'להבין לעומק את עצמך, את המיניות שלך ואת הדפוסים שמעצבים את האינטימיות והקשרים בחייך.',
]

const forWhom = [
  'לאנשים שמחפשים ליווי מקצועי, רגיש ולא שיפוטי.',
  'לאנשים שרוצים להרגיש בביטחון ובעוצמה שלהם ולחיות את החיים שהם באמת רוצים.',
  'לאנשים שחווים פער בין איך שהיו רוצים לחיות את המיניות והיחסים שלהם לבין מה שקורה בפועל. שיודעים ומרגישים שאפשר אחרת אך לא בטוחים איך.',
  'לאנשים שמרגישים תקיעות, בלבול או קושי במיניות, באינטימיות או בקשרים, ורוצים שינוי אמיתי ומעמיק.',
]

const faq = [
  {
    q: 'האם זה דיסקרטי?',
    a: 'בהחלט. כל התהליך מתקיים בפרטיות מלאה, במרחב בטוח, מקצועי ולא שיפוטי.',
  },
  {
    q: 'האם זה מתאים גם אם קשה לי להיפתח או לסמוך?',
    a: 'כן. הרבה אנשים מגיעים בדיוק מהמקום הזה. בניית אמון ותחושת ביטחון היא חלק מהתהליך, ואין ציפייה להיפתח מיד או "להצליח" במשהו.',
  },
  {
    q: 'מה אם אני חושש/ת להציף רגשות קשים?',
    a: 'העבודה נעשית בהדרגה ובזהירות, תוך הקשבה מלאה לגבולות שלך. לא נכנסים לשום מקום בלי שיש תחושת ביטחון והחזקה.',
  },
  {
    q: 'מה אם אני לא יודע/ת בדיוק מה הבעיה או מאיפה להתחיל?',
    a: 'אין צורך לדעת מראש. חלק מהליווי הוא לעזור לך להבין מה קורה לך, לנסח את הקושי יחד ולגלות בהדרגה מה מבקש תשומת לב וריפוי.',
  },
  {
    q: 'מה אם אני מרגיש/ה בושה או חוסר נוחות לדבר על מיניות?',
    a: 'זה טבעי מאוד. מיניות היא תחום רגיש ואינטימי עבור רוב האנשים. חלק מהתהליך הוא ליצור עבורך מרחב בטוח, שבו מתקדמים בקצב שלך, בלי לחץ ובלי צורך לחשוף יותר ממה שמתאים לך בכל רגע.',
  },
  {
    q: 'האם זה מתאים גם אם הקושי הוא פיזי?',
    a: 'כן. פעמים רבות קשיים פיזיים במיניות קשורים גם למרכיבים רגשיים. ניגש לזה בעדינות, במקצועיות ובהתאמה מלאה אליך.',
  },
  {
    q: 'האם חייבים להגיע לתהליך ארוך?',
    a: 'לא. יש מי שמגיעים למספר מפגשים ממוקדים ויש מי שבוחרים בתהליך מתמשך. הכל מותאם אליך, לצרכים שלך ולקצב שנכון לך.',
  },
]

function CtaButton({ variant = 'red' }: { variant?: 'red' | 'copper' }) {
  return (
    <Btn href="#contact" variant={variant}>
      אשמח לקבל פרטים נוספים
    </Btn>
  )
}

export default async function PersonalCoachingPage() {
  const testimonials = await fetchTestimonials().catch(() => [])

  return (
    <main id="main" className="crs">
      <BreadcrumbJsonLd items={[
        { name: 'דף הבית', url: 'https://www.talroman.com' },
        { name: 'ליווי אישי', url: 'https://www.talroman.com/personal-coaching' },
      ]} />
      <FaqJsonLd items={faq.map(f => ({ question: f.q, answer: f.a }))} />

      {/* 1 ── Hero ── */}
      <section className="phero crs-hero">
        <div className="wrap">
          <div className="copy">
            <p className="eyebrow rv">מרחב בטוח ולא שיפוטי</p>
            <h1 className="rv d1">
              תהליך ליווי <span className="hand">אישי</span>
            </h1>
            <p className="lead rv d2">
              ליווי רגשי אישי ומקצועי להתפתחות ולשינוי דרך עבודה עם הקשיים, הכאבים והתקיעויות במיניות וביחסים שלך.
            </p>
            <p className="crs-sub rv d2">
              אני מזמינה אותך לעבור איתי תהליך שמאפשר לעצור בתוך הקושי,
              להבין לעומק מה מתרחש בגוף וברגש — וליצור את החיים האינטימיים שאת\ה חולמ\ת עליהם.
            </p>
            <div className="crs-cta rv d3">
              <CtaButton />
            </div>
          </div>
          <div className="pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/coaching-tal.webp?v=2" alt="טל רומן" fetchPriority="high" />
          </div>
        </div>
      </section>

      {/* 2 ── Personal Story ── */}
      <section className="crs-sec paper" aria-label="הסיפור שלי">
        <div className="wrap">
          <div className="crs-text">
            <p className="crs-first rv">
              יכול להיות שכבר הרבה זמן משהו לא עובד לך.
              שיש רצון עמוק שהמיניות והאינטימיות בחיים שלך ירגישו אחרת,
              אבל לקח זמן עד שהעזת לפנות לעזרה.
            </p>
            <p className="crs-hand rv">
              <span className="hand">אני מבינה אותך.</span>
            </p>
            <p className="rv">
              מיניות ויחסים הם תחומים מאוד רגישים ומורכבים,
              שלרוב מלווים בבושה, אשמה ותסכול,
              ולפעמים קשה להאמין שבאמת אפשר לשנות שם משהו.
            </p>
            <p className="rv">
              אני מכירה את המקומות האלו לא רק מהקליניקה, אלא גם מהחיים שלי.
              שנים הרגשתי שהמיניות שלי תקועה —
              שהפער בין מה שידעתי ורציתי שיהיה
              לבין מה שקרה בפועל היה כואב ומתסכל.
            </p>
            <p className="rv">
              כמעט ויתרתי, אבל משהו בתוכי לא הסכים לוותר
              ולקח אותי לתהליך מטורף שהפך אותי למי שאני היום —
              אישה שחיה את החיים שהיא חלמה.
            </p>
            <p className="crs-em rv">
              חיים מלאים בהגשמה ובעונג, עם בן זוג מדהים, מיניות וואו,
              והכי חשוב — גרם לי לאהוב את עצמי באמת.
            </p>
            <p className="rv">
              דווקא המסע האישי הזה הוא מה שהפך את התחום הזה ללב העשייה שלי היום.
              המטרה שלי היא לעזור לך לממש את הפוטנציאל שלך —
              גם במיניות, גם בקשרים, ובכלל בחיים.
            </p>
            <div className="ty-extra crs-note rv">
              <p>
                הליווי שאני מציעה משלב שיח רגשי מעמיק עם עבודה דרך הגוף,
                באופן שאינו כולל מגע מצידי, אלא נעזר בלמידה מעמיקה של הגוף שלך
                כדי להבין את הצרכים הכי עמוקים שלך —
                וגם כדי להגיע לחלקים לא מודעים ש&quot;תוקעים אותך&quot;,
                ובכך ליצור תהליכי שחרור וריפוי שלא תמיד מתאפשרים דרך שיחה בלבד.
              </p>
            </div>
            <div className="crs-btn rv">
              <CtaButton />
            </div>
          </div>
        </div>
      </section>

      {/* 3 ── What We'll Learn ── */}
      <CourseLearnSection items={learnItems} />

      {/* 4 ── For Whom ── */}
      <CourseWhoSection items={forWhom} />

      {/* 5 ── Testimonials ── */}
      <CourseTestimonials testimonials={testimonials} />

      {/* 6 ── Pricing ── */}
      <section className="ty-offer crs-offer" aria-labelledby="pc-price-h">
        <div className="wrap ty-ogrid">
          <h2 id="pc-price-h" className="rv">מיקום ועלויות</h2>
          <div className="crs-otext rv d1">
            <p className="ty-price">₪400</p>
            <p className="crs-price-note">לפגישה · שעה מלאה</p>
            <ul className="crs-facts">
              <li>קליניקה בדרום תל אביב או בזום</li>
              <li>תדירות מומלצת — פעם בשבוע, עם גמישות מלאה לפי הצורך</li>
              <li>פרטיות מלאה ומרחב לא שיפוטי</li>
            </ul>
            <CtaButton variant="copper" />
          </div>
        </div>
      </section>

      {/* 7 ── FAQ ── */}
      <CourseFAQSection items={faq.map(f => ({ question: f.q, answer: f.a }))} />

      {/* 8 ── Contact Form ── */}
      <section id="contact" className="crs-sec sage crs-form-sec" aria-labelledby="pc-contact-h">
        <div className="wrap">
          <div className="crs-head rv">
            <h2 id="pc-contact-h" className="h-l">
              השאירי <span className="hand">פרטים</span>
            </h2>
            <p className="lead">ואחזור אליך בהקדם לתיאום שיחת היכרות</p>
          </div>
          <div className="lead-wrap rv d1">
            <LeadForm tag="ליווי-אישי" status="קר" />
          </div>
        </div>
      </section>
    </main>
  )
}
