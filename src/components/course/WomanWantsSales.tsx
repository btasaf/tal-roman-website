import type { Testimonial } from '@/lib/types'
import CourseCta from './CourseCta'
import WwVideo from './WwVideo'
import WwHero from './WwHero'
import '@/styles/pages/ww.css'

// Sales page for "מה נשים באמת רוצות במיטה".
// All copy is Tal's, word for word, from "טל רומן – סקיצת תוכן סופית" (locked – do not rephrase).
// Concept: the page moves like an intimate evening – a candle-lit night opening, his questions taking over the
// screen one by one as he scrolls (the signature moment), then the warm paper of knowledge, back to the night
// for the course clips and the offer. Soft wave seams between night and paper.

interface Props {
  slug: string
  ctaUrl?: string
  price?: string
  guarantee?: string
  testimonials: Testimonial[]
}

const Em = ({ children }: { children: React.ReactNode }) => <em className="ww-em">{children}</em>


const QUESTIONS = ['מה היא אוהבת?', 'מה היא רוצה?', 'למה היא מצפה?', 'האם אוכל להביא אותה לשיאים חדשים?', 'טוב לנו במיטה, אבל האם אפשר יותר?']

const MODULES = [
  { t: 'למה היא לא מבינה אותי?!', d: 'הסיבות שהיא לא מבינה אותך והדרכים לתקשר את הרצונות והקשיים שלך במיטה, בצורה שתגרום לה לרצות לעשות את המגע והחיבור איתך מבלי להיפגע.' },
  { t: 'איך משתחררים ומשתעשעים במיטה?', d: 'נלמד איך לגעת ולהרטיט את גופה ואיברי מינה של האישה בצורה קשובה ונעימה לה, על מנת לפתוח את האינטימיות הרגשית והפיזית ולגרום לשניכם להשתחרר, לענג ולחקור זה את זו.' },
  { t: 'להצית את התשוקה', d: 'דרכים יעילות ליצור תשוקה מטורפת על ידי אמנות החיזור המקרב – חיזור נעים ורצוי לשני הצדדים, שמתאים למערכות יחסים קצרות וארוכות, גם לפני וגם אחרי מעשה האהבה.' },
  { t: 'להיות המאהב המושלם', d: 'תלמד איך אתה כגבר יכול לעזור לאישה להתמסר אליך במיטה, להשתחרר לחלוטין ולחוות עונג מלא עם כמה וכמה סוגי אורגזמות שונים ומגוונים!' },
  { t: 'להטריף אותה מעונג', d: 'איך להטריף אותה מעונג באופן שיהלום גם את הקצב, הצרכים והגוף שלך.\nחלק זה כולל הדגמה חיה על דוגמנית (ללא עירום), עם תרגילים פשוטים אך עוצמתיים ואפקטיביים כולל עיסוי שדיים, טכניקות וסוגי מגע ועונג באיבר הM*ן.' },
  { t: 'HOLD ON!', d: 'אסביר כיצד להאריך את מעשה האהבה, לעכב את השפיכה ואיך להתמיר את האנרגיה המינית ככלי להגברת העונג של שניכם.' },
]

const FIT = [
  'מתחשק לך להכיר אזורי עונג חדשים, תחושות וסוגי מגע שונים',
  'אתה לא בטוח מה נעים לה',
  'התשוקה ביניכם דעכה או שהיחסים הפכו בנאליים',
  'מסקרן אותך לגלות כמה טוב זה עוד יכול להיות',
  'חשוב לך ללמוד את מה שרוב הגברים לא יודעים על עונג נשי',
  'אתה רוצה לדעת איך מדליקים לה את החשק והתשוקה',
  'חשוב לך לעבוד על הפתיחות ביניכם במיטה',
  'אתה רוצה להכניס חיזור וציפייה גם בתוך השגרה',
]

const FAQ = [
  { q: 'האם הקורס מתאים גם למי שלא בזוגיות כרגע?', a: 'כן. הידע שתלמד רלוונטי לכל מפגש אינטימי שתהיה בו בעתיד. גברים רבים רוכשים את הקורס הזה כדי להגיע לקשר הבא שלהם ממקום בטוח, רגוע ובעל הבנה הרבה יותר טובה של נשים.' },
  { q: 'האם הקורס מתאים גם למי שכבר מנוסה במיטה?', a: 'בוודאי. הרבה גברים מנוסים מגלים שהם מכירים רק חלק קטן ממה שנשים באמת צריכות כדי להיפתח ולהתענג עד הסוף. ההדרכה תחדד, תעמיק ותיתן לך כלים שלא מלמדים בשום מקום אחר.' },
  { q: 'הזוגיות שלנו בתקופה האחרונה לא להיט. זה יעזור לחזק אותה?', a: 'יתכן מאוד. הרבה פעמים ירידה בתשוקה וגם בתקשורת היומיומית נובעת מחוסר הבנה של הצרכים הרגשיים והפיזיים. הקורס הזה נותן לך כלים להחזיר בעדינות ובנחישות את החיבור, המשחקיות, הביטחון והרצון למגע.' },
  { q: 'האם אפשר ליישם את מה שלומדים מיד?', a: 'כן. הכל בנוי כך שתוכל להבין ולהתחיל ליישם כבר מהמפגש או הדייט הבא, גם ברמת התקשורת, גם ברמת העונג וגם ברמת הביטחון שאתה מביא למיטה.' },
  { q: 'כמה זמן לוקח לסיים את כל פרקי הקורס?', a: 'הפורמט קצר, ממוקד ופרקטי. אפשר לצפות בכל החומר (מעל 3 שעות של הקלטות) בבת אחת או בחלקים. כמו כן, תמיד אפשר לצפות שוב בפרקטיקות והתרגולים.' },
]



// Soft wave between two backgrounds (the transition Tal liked on the communities page)
function Seam({ to, flip = false }: { to: string; flip?: boolean }) {
  return (
    <svg className={`ww-seam${flip ? ' flip' : ''}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 60C240 10 480 0 720 30s480 60 720 10V90H0Z" fill={to} />
    </svg>
  )
}

export default function WomanWantsSales({ slug, ctaUrl, price, guarantee, testimonials }: Props) {
  const cta = (label: string, variant: '' | 'red' | 'copper' = 'red') => (
    <CourseCta ctaUrl={ctaUrl} ctaButtonLabel={label} slug={slug} variant={variant} />
  )
  const quotes = testimonials
    .filter((t) => t.body?.trim() && t.courseTitle && (t.courseTitle.includes('מה נשים') || t.courseTitle.includes('לגברים')))
    .slice(0, 8)

  return (
    <div className="ww">
      {/* ── 1. OPENING (approved by Tal 26.12) ── */}
      <WwHero cta={<CourseCta ctaUrl={ctaUrl} ctaButtonLabel="זה בול מה שאני צריך!" slug={slug} variant="copper" arrow={false} />} />

      {/* ── 1b. THE COURSE ON SCREEN – laptop + phone playing real course moments ── */}
      <section className="ww-night ww-show">
        <div className="wrap ww-show-grid">
          <div className="ww-devices" aria-hidden="true">
            <div className="ww-laptop">
              <div className="scr">
                <video src="/assets/video/ww-reel.mp4" poster="/assets/img/ww-reel-poster.webp" autoPlay muted loop playsInline preload="metadata" />
              </div>
              <div className="base" />
            </div>
            <div className="ww-phone">
              <video src="/assets/video/ww-phone.mp4" poster="/assets/img/ww-phone-poster.webp" autoPlay muted loop playsInline preload="metadata" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. HIS QUESTIONS (signature: they take over the screen one by one while scrolling) ── */}
      <section className="ww-night ww-qsec" aria-labelledby="ww-q-h">
        <div className="wrap ww-q-head">
          <h2 id="ww-q-h" className="ww-h2 light">
            רוב הגברים (וגם רוב הנשים) מעולם לא למדו איך המיניות הנשית <Em>באמת</Em> פועלת
          </h2>
          <p className="ww-sub">לא ברמה הפיזיולוגית, לא ברמה הרגשית, ולא ברמה האינטימית היומיומית.</p>
        </div>
        <div className="ww-qs" style={{ '--n': QUESTIONS.length } as React.CSSProperties}>
          <div className="ww-qs-stage">
            {QUESTIONS.map((q, i) => (
              <p key={q} className="ww-q" style={{ '--i': i } as React.CSSProperties}>{q}</p>
            ))}
            <span className="ww-qs-bar" aria-hidden="true" />
          </div>
        </div>
        <div className="wrap ww-q-after">
          <p>השאלות האלה בטח מסתובבות לך בראש בין אם אתה מרגיש שהתשוקה ביניכם דעכה, שהיא התרחקה, כבר פחות יוזמת או שהסקס הפך צפוי ובנאלי, ובין אם כבר עובד לכם נהדר ביחד, אבל מסקרן אותך לגלות עוד תחושות, עוד עונג ועוד אפשרויות שטרם חקרתם.</p>
        </div>
        <Seam to="#FAF5EF" />
      </section>

      {/* ── 3. THE PROMISE (paper) ── */}
      <section className="ww-paper ww-promise">
        <div className="wrap">
          <p className="ww-big">בכל אחד מהמצבים האלה, היכרות עמוקה יותר עם מה שמעורר אותה ומה נעים לה יכולה לפתוח בפניכם עולם חדש – להצית עוד תשוקה, לשדרג, להעמיק את היחסים ולהביא אותם לשיאים חדשים ונפלאים.</p>
          <p className="ww-note">בקורס תלמד איך לשלב בין מגע לתקשורת כדי לעורר את החשק, להעשיר את החוויה וליצור קרבה טבעית וזורמת ששניכם נהנים ממנה, בלי מאמץ מיותר.</p>
        </div>
      </section>

      {/* ── 4. VOICES – a slow drifting ribbon ── */}
      {quotes.length > 0 && (
        <section className="ww-paper ww-voices" aria-labelledby="ww-v-h">
          <div className="wrap">
            <h2 id="ww-v-h" className="ww-h2">תראה מה משתתפים כמוך מספרים על הקורס</h2>
          </div>
          <div className="ww-ribbon">
            <div className="ww-track">
              {[...quotes, ...quotes].map((t, i) => (
                <figure key={i} className="ww-quote" aria-hidden={i >= quotes.length || undefined}>
                  <blockquote>{t.body}</blockquote>
                  <figcaption>{t.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 5. CURRICULUM – numerals fill with candle light as you pass them ── */}
      <section className="ww-paper ww-learn" aria-labelledby="ww-l-h">
        <div className="wrap">
          <h2 id="ww-l-h" className="ww-h2">בקורס תלמד:</h2>
          <ol className="ww-mods">
            {MODULES.map((m, i) => (
              <li key={m.t}>
                <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="shot" src={`/assets/img/ww-ch${i + 1}.webp`} alt="" loading="lazy" />
              </li>
            ))}
          </ol>
        </div>
        <Seam to="#1B0A0E" />
      </section>

      {/* ── 6. THE STAGE – a taste of the course ── */}
      <section className="ww-night ww-stage" aria-labelledby="ww-s-h">
        <div className="ww-spot" aria-hidden="true" />
        <div className="wrap">
          <h2 id="ww-s-h" className="ww-h2 light">טעימה ממה שמחכה לך בקורס</h2>
          <div className="ww-vids">
            <WwVideo src="/assets/video/ww-spark.mp4" poster="/assets/img/ww-spark-poster.webp" label="התשוקה ביניכם דעכה" />
            <WwVideo src="/assets/video/ww-good.mp4" poster="/assets/img/ww-good-poster.webp" label="כבר עובד לכם נהדר ביחד" />
          </div>
          <div className="ww-center">{cta('אני רוצה להיות המאהב המושלם!', 'copper')}</div>
        </div>
        <Seam to="#FAF5EF" />
      </section>

      {/* ── 7. WHATSAPP + SKILL + FIT (paper) ── */}
      <section className="ww-paper ww-skill-sec" aria-labelledby="ww-k-h">
        <div className="wrap ww-skill">
          <div className="ww-skill-pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/side-1.webp" alt="" loading="lazy" />
          </div>
          <div className="ww-skill-t">
            <h2 id="ww-k-h" className="ww-h2">מיניות היא <span className="ww-hand">מיומנות</span></h2>
            <p>והקורס הזה מלמד אותך בדיוק איך לפתח אותה, מתוך ידע ופרקטיקות שרוב הגברים (וחלק גדול מהנשים) מעולם לא נחשפו אליהם קודם, וחבל.</p>
            <p>הקורס מבוסס על סרטוני וידאו ממוקדים, ברורים ואפקטיביים, שניתן לצפות בהם מכל מקום שתרצה, ולחזור אליהם שוב ושוב גם בעתיד.</p>
            <div className="ww-wa">
              <span className="ww-wa-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.3-.7a11.4 11.4 0 0 1-4.5-4c-.3-.5-1.2-1.6-1.2-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c0 .2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" /></svg>
              </span>
              <div>
                <h3>הידעת? יש לנו גם קבוצת ווצאפ סגורה למשתתפי הקורס</h3>
                <p className="sub">(ואתה בוחר אם לקחת בה חלק)</p>
                <p>מיד לאחר ההרשמה תקבל לינק הצטרפות לקבוצה שבה אפשר לשאול אותי שאלות בנוגע לתכני הקורס ולקבל מענה נוסף, עוד ידע והכוונה.</p>
                <p>גם אם הצטרפת, אין חובה להיות פעיל - אתה יכול להישאר איתנו גם כשותף שקט, ללמוד ולדעת, כמה שרק תרצה.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap">
          <h2 className="ww-h2 ww-fit-h">זה בול בשבילך אם:</h2>
          <ul className="ww-fit">
            {FIT.map((f) => (
              <li key={f}>
                <svg className="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <Seam to="#1B0A0E" />
      </section>

      {/* ── 8. THE INVITATION (offer) ── */}
      <section className="ww-night ww-offer" aria-labelledby="ww-o-h">
        <div className="wrap">
          <div className="ww-card">
            <h2 id="ww-o-h" className="ww-card-t">מה נשים <span className="ww-hand">באמת</span> רוצות במיטה</h2>
            {price && <p className="ww-card-price">{price}</p>}
            <ul className="ww-inc">
              <li>6 פרקים, מעל 3 שעות של הקלטות</li>
              <li>סרטונים קצרים ופרקטיים עד כ-12 דקות לכל פרק</li>
              <li>הדרכה מעשית על דוגמנית (ללא עירום)</li>
              <li>קבוצת ווצאפ סגורה למשתתפי הקורס</li>
              <li>צפייה נוחה מכל מקום, ולחזור אליהם שוב ושוב גם בעתיד</li>
            </ul>
            {cta('לרכישת הקורס', 'copper')}
            {guarantee && <p className="ww-guard">{guarantee.replace(/ל(\d)/g, 'ל-$1')}</p>}
          </div>
        </div>
        <Seam to="#FAF5EF" />
      </section>

      {/* ── 9. FAQ ── */}
      <section className="ww-paper ww-faq-sec" aria-labelledby="ww-f-h">
        <div className="wrap">
          <h2 id="ww-f-h" className="ww-h2">שאלות ותשובות</h2>
          <div className="ww-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<i aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. CLOSE ── */}
      <section className="ww-paper ww-end">
        <div className="wrap">
          <h2 className="ww-end-t">עכשיו <span className="ww-hand">תורך</span></h2>
          <p>הצטרף למאות גברים שכבר נהנים מתשוקה, חיבור ועונג עוצמתיים בזוגיות שלהם</p>
          {cta('לרכישת הקורס')}
        </div>
      </section>
    </div>
  )
}

export const WOMAN_WANTS_FAQ = FAQ.map((f) => ({ question: f.q, answer: f.a }))
