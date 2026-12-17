import type { Metadata } from 'next'
import Link from 'next/link'
import Btn from '@/components/site/Btn'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import '@/styles/pages/legal.css'

const TITLE = 'הצהרת נגישות'
const DESC = 'הצהרת הנגישות של אתר טל רומן (talroman.com): מה עשינו כדי שהאתר יהיה נגיש, מגבלות ידועות ודרכי פנייה בנושא נגישות.'
const URL = 'https://www.talroman.com/accessibility'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: `${TITLE} | טל רומן`, description: DESC, url: URL, locale: 'he_IL', type: 'website' },
}

const WHATSAPP = 'https://wa.me/972586540744'

export default function AccessibilityPage() {
  return (
    <main id="main" className="legal">
      <BreadcrumbJsonLd items={[
        { name: 'דף הבית', url: 'https://www.talroman.com' },
        { name: TITLE, url: URL },
      ]} />

      <header className="legal-head">
        <div className="wrap">
          <p className="eyebrow rv">talroman.com</p>
          <h1 className="h-l rv d1">
            הצהרת <span className="hand">נגישות</span>
          </h1>
          <p className="lead rv d2">
            חשוב לנו שכל אחת ואחד יוכלו להשתמש באתר בנוחות, לקרוא את התכנים, להירשם לקורסים וליצור קשר – בלי קשר למגבלה, למכשיר או לדרך הגלישה.
          </p>
        </div>
      </header>

      <article className="legal-body wrap">
        <section aria-labelledby="a11y-1">
          <h2 id="a11y-1">כללי</h2>
          <p>
            אתר talroman.com פועל בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, התשנ&quot;ח-1998, ולתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע&quot;ג-2013 (ובכלל זה תקנה 35).
            האתר הותאם, ככל האפשר, לדרישות התקן הישראלי ת&quot;י 5568, המבוסס על הנחיות WCAG 2.0 ברמה AA של ארגון W3C.
          </p>
        </section>

        <section aria-labelledby="a11y-2">
          <h2 id="a11y-2">מה עשינו כדי שהאתר יהיה נגיש</h2>
          <ul>
            <li>האתר בנוי ב-HTML סמנטי: כותרות בסדר היררכי, אזורי ניווט, תוכן ראשי ופוטר מוגדרים, כדי שקוראי מסך יוכלו לנווט בו בקלות.</li>
            <li>ניתן לנווט בכל האתר באמצעות המקלדת בלבד (Tab, Shift+Tab, Enter), ובראש כל עמוד יש קישור &quot;דילוג לתוכן&quot;.</li>
            <li>לכל רכיב שמקבל פוקוס יש מסגרת פוקוס ברורה ובולטת.</li>
            <li>האתר כתוב בעברית ומוגדר בכיווניות מימין לשמאל (RTL), כך שטכנולוגיות מסייעות מקריאות אותו בסדר הנכון.</li>
            <li>צבעי הטקסט והרקע נבחרו כך שתהיה ניגודיות מספקת לקריאה.</li>
            <li>האתר מכבד את הגדרת &quot;הפחתת תנועה&quot; (prefers-reduced-motion) של מערכת ההפעלה: מי שהפעיל אותה יראה את העמודים ללא אנימציות.</li>
            <li>לתמונות בעלות משמעות יש טקסט חלופי (alt), ותמונות עיטור מוסתרות מקוראי מסך.</li>
            <li>שדות הטפסים מסומנים בתוויות ברורות, והודעות שגיאה מוצגות בטקסט ליד השדה.</li>
            <li>שאלות ותשובות ותפריטים נפתחים בנויים מרכיבים שאפשר להפעיל במקלדת, והתפריט במובייל מוגדר כרכיב נגיש.</li>
            <li>האתר מותאם לתצוגה במחשב, בטאבלט ובטלפון, ותומך בהגדלת טקסט באמצעות הדפדפן עד 200%.</li>
          </ul>
        </section>

        <section aria-labelledby="a11y-3">
          <h2 id="a11y-3">מגבלות ידועות</h2>
          <p>
            למרות המאמצים, ייתכן שחלקים מסוימים באתר עדיין אינם נגישים במלואם. בין היתר:
          </p>
          <ul>
            <li>סרטוני וידאו והדרכות מוקלטות עשויים שלא לכלול כתוביות או תמלול מלא.</li>
            <li>תכנים ושירותים של צדדים שלישיים המוטמעים באתר או מקושרים ממנו (כמו עמודי תשלום, פלטפורמת הקורסים, נגני וידאו ורשתות חברתיות) אינם בשליטתנו, ונגישותם באחריות הגורם המפעיל.</li>
            <li>חלק מהמסמכים והקבצים להורדה שהועלו בעבר עשויים שלא להיות נגישים במלואם.</li>
          </ul>
          <p>אנחנו ממשיכים לשפר את הנגישות באתר באופן שוטף.</p>
        </section>

        <section aria-labelledby="a11y-4">
          <h2 id="a11y-4">נתקלת בבעיה? נשמח לעזור</h2>
          <p>
            אם נתקלת ברכיב שאינו נגיש, או שיש לך הצעה לשיפור, נשמח לשמוע. כדאי לציין בפנייה את כתובת העמוד, תיאור קצר של הבעיה ואת סוג הדפדפן והטכנולוגיה המסייעת שבהם השתמשת (אם השתמשת).
            נשתדל לחזור אליך בהקדם ולטפל בפנייה.
          </p>
          <ul className="legal-contact">
            <li>
              דרך <Link href="/contact">עמוד צור קשר</Link>
            </li>
            <li>
              בוואטסאפ:{' '}
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" dir="ltr">
                058-654-0744
              </a>
            </li>
          </ul>
          <div className="legal-btns">
            <Btn href="/contact" variant="red">פנייה בנושא נגישות</Btn>
            <Btn href={WHATSAPP} variant="ghost">שליחת הודעה בוואטסאפ</Btn>
          </div>
        </section>

        <p className="legal-date">עודכן לאחרונה: 17.12.2026</p>
      </article>
    </main>
  )
}
