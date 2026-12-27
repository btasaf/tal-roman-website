import type { Metadata } from 'next'
import Btn from '@/components/site/Btn'
import WwHero from '@/components/course/WwHero'
import WwArcLine from '@/components/course/WwArcLine'
import WwOrderForm from '@/components/course/WwOrderForm'
import WwVideo from '@/components/course/WwVideo'
import '@/styles/pages/ww-q-preview.css'

// Temporary preview for Tal: the "his questions" section (the sun), right under the approved opening. Delete after porting.
export const metadata: Metadata = { title: 'חלק השאלות', robots: { index: false, follow: false } }

const QS = ['מה היא הכי אוהבת?', 'מה היא רוצה?', 'למה היא מצפה?', 'כמה היא נהנית עכשיו?', 'כמה היא מתמסרת אלי?', 'איך לגרום לה להתענג יותר?', 'האם אוכל להביא אותה לשיאים חדשים?', 'האם אפשר יותר?']
const GAINS = ['לדעת בדיוק איפה ואיך לגעת בגוף הספציפי שלה', 'להביא אותה לתחושות ושיאים שהיא עוד לא חוותה', 'להחזיר תשוקה וחשק שירדו', 'להרגיש ביטחון מלא במיטה', 'שהיא תחכה למגע שלך ואפילו תיזום לבד', 'שהיא תידלק הרבה יותר מהר']

// the seven chapters, word for word from the paid landing page (the version before the sensual-massage message) – Tal 27.12
const CHAPTERS: { sep: string | null; t: string; p: string }[] = [
  {
    "sep": null,
    "t": "מה הכי מעורר נשים לאורך זמן?",
    "p": "תשוקה לא מתחילה במיטה, היא נבנית הרבה לפני. בפרק הראשון תלמד איך נשים באמת מתעוררות דרך היום־יום: איך לגרום לה <b>לחשוב עליך באמצע היום</b>, לחכות למפגש, ולהגיע אליו כבר פתוחה, מחוברת ורוצה. איך ליצור <b>משיכה מתמשכת וקבועה</b>, לא משהו שקורה רק ״כשמסתדר״ או דורש מאמץ מתיש."
  },
  {
    "sep": null,
    "t": "תקשורת נכונה שמקרבת (לפני, בתוך ואחרי מעשה האהבה)",
    "p": "נצלול לפערים בין איך גברים ונשים חווים תקשורת, ואיך לפעמים <b>משפט אחד קטן</b> יכול לקרב… או לסגור. תלמד איך לבטא רצונות, גבולות ופנטזיות בדרך שמעוררת ומקרבת את שניכם, ואיך ליצור ״שיח״ בזמן המפגש האינטימי, כזה שלא קוטע את הרגע, לא שובר את האווירה, ולא הופך את החוויה לטכנית או מביכה, אלא מרגיש טבעי, בטוח, מושך ומעורר."
  },
  {
    "sep": null,
    "t": "איך ליצור אווירה שמעלה את החשק",
    "p": "איך לגרום לגוף שלה להשתחרר, ללב להיפתח, ולרצון להופיע מעצמו, <b>עוד לפני שנוגעים בכלל</b>."
  },
  {
    "sep": null,
    "t": "טכניקות מגע מעוררות בכל הגוף",
    "p": "הקורס כולל לימוד מעשי של מגע באזורים שונים בגוף, שמטרתו גם לעורר בה חשק אליך וגם לגרום לה להרגיש <b>בטוחה, משוחררת ורצויה</b> לידך, כך שהאינטימיות תרגיש זורמת, טבעית ומלאת חשק לשני הצדדים. <b>ובעיקר, איך להתאים כל מגע בדיוק אליה, לפי התגובות שלה.</b>"
  },
  {
    "sep": null,
    "t": "בית החזה כשער לתשוקה, רגש וחיבור",
    "p": "בפרק הזה תגלה למה אזור בית החזה הוא הרבה יותר מ״אזור חושני״. הידעת שגם האזור הזה זקוק <b>להדרגתיות ולסבלנות</b>? שמגע נכון בו יכול להשפיע משמעותית על העוררות בכל הגוף? בפרק הזה נגלה את הסודות של אחד האזורים הרגישים ביותר בגוף האישה."
  },
  {
    "sep": null,
    "t": "נקודות רגישות שלא מכירים, חלק א׳: מבחוץ",
    "p": "הידעת שהחוויה של אישה יכולה להגיע לעוצמות שונות, בדרכים שונות? ושיש בגוף שלה <b>נקודות רגישות שלא מספיק מוכרות</b>, שגם מעוררות תשוקה וגם משחררות? בפרק זה נלמד את הנקודות השונות, את טכניקות המגע בכל אחת מהן, ואיך להתאים אותן בדיוק לבת הזוג שלך."
  },
  {
    "sep": null,
    "t": "נקודות רגישות שלא מכירים, חלק ב׳: לעומק",
    "p": "לא סתם להרבה נשים קשה להגיע לעוצמות האלה מבפנים. זה דורש הרבה יותר מטכניקה נכונה: זה דורש <b>ביטחון, אמון ויכולת לשחרר שליטה</b>. כשאתה עושה את זה נכון, אתה עוזר לה לסמוך עליך ולהרפות. בפרק זה נלמד איך ליצור את האמון הזה ואיך לגעת בצורה הנכונה, בדרך שתאפשר לה לחוות איתך חוויה עמוקה שהיא לא רק פיזית, אלא גם רגשית ומחברת."
  }
]

// WhatsApp screenshots from men who took this course (the ones chosen for the paid landing page) – Tal 27.12
const FIT_YES = [
  'אתה רוצה לגלות איך החשק הנשי באמת פועל, וליצור לבת הזוג תחושת ביטחון, פתיחות ועוררות שמאפשרת לה להיפתח ולהתחבר.',
  'אתה רוצה להפוך את המיניות ביניכם למשהו עמוק מסקרן ומלהיב יותר.',
  'נמאס לך לנחש מה עובד ומה לא, ואתה רוצה כלים ברורים ופשוטים לתקשורת אינטימית מדויקת, זורמת ומלהיבה.',
]
const FIT_NO = [
  ['אתה מחפש טריק של שנייה שיגרום לה "להידלק",', ' בלי לשנות שום דבר אצלך.'],
  ['אתה מחפש דרך לשכנע אותה או ללחוץ עליה', ' כשהיא לא רוצה. כאן לומדים איך היא תרצה בעצמה.'],
  ['בת הזוג שלך לא מוכנה בשום צורה לשתף פעולה', ' או לנסות משהו חדש. הכלים עובדים כשיש פתח, גם אם הוא קטן.'],
]
const INCLUDES = [
  '7 פרקים',
  'כ־13 דקות לפרק',
  'תרגולים פרקטיים',
  'הדגמות מעשיות על דוגמנית 🎥',
  'קבוצת ווצאפ סגורה למשתתפי הקורס',
  'צפייה נוחה מכל מקום, ולחזור אליהם שוב ושוב גם בעתיד',
]
const FAQS = [
  { q: 'האם הרכישה דיסקרטית? מה יופיע בפירוט כרטיס האשראי?', a: 'כן, לגמרי. בפירוט החיוב יופיע רק "טל רומן". הגישה לקורס נשלחת למייל שלך, והצפייה פרטית, בכל זמן ומקום שתרצה.' },
  { q: 'האם הקורס מתאים גם למי שלא בזוגיות כרגע?', a: 'כן. הידע שתלמד רלוונטי לכל מפגש אינטימי שתהיה בו בעתיד. גברים רבים רוכשים את הקורס הזה כדי להגיע לקשר הבא שלהם ממקום בטוח, רגוע ובעל הבנה הרבה יותר טובה של נשים.' },
  { q: 'האם הקורס מתאים גם למי שכבר מנוסה במיטה?', a: 'בוודאי. הרבה גברים מנוסים מגלים שהם מכירים רק חלק קטן ממה שנשים באמת צריכות כדי להיפתח ולהתענג עד הסוף. ההדרכה תחדד, תעמיק ותיתן לך כלים שלא מלמדים בשום מקום אחר.' },
  { q: 'הזוגיות שלנו בתקופה האחרונה לא להיט. זה יעזור לחזק אותה?', a: 'יתכן מאוד. הרבה פעמים ירידה בתשוקה וגם בתקשורת היומיומית נובעת מחוסר הבנה של הצרכים הרגשיים והפיזיים. הקורס הזה נותן לך כלים להחזיר בעדינות ובנחישות את החיבור, המשחקיות, הביטחון והרצון למגע.' },
  { q: 'האם זה מתאים לצפייה ביחד, כזוג?', a: 'בהחלט. הקורס נבנה עבור גברים, אבל צפייה משותפת יכולה להיות חוויה מקרבת בפני עצמה. היא פותחת שיחה על מה שנעים לה ומאפשרת לכם לחקור יחד, בקצב שלכם ובפרטיות של הבית.' },
  { q: 'האם אפשר ליישם את מה שלומדים מיד?', a: 'כן. הכל בנוי כך שתוכל להבין ולהתחיל ליישם כבר מהמפגש או הדייט הבא, גם ברמת התקשורת, גם ברמת העונג וגם ברמת הביטחון שאתה מביא למיטה.' },
]
const REVIEWS: [number, number][] = [[589,238],[595,210],[595,285],[583,130],[589,132],[276,108],[276,96],[276,88],[276,114],[696,204],[276,82],[525,138],[276,70],[276,76],[700,694],[700,453],[700,192]]

// "why it works" – Tal's own text, word for word (27.12)
const WHY = [
  {
    "t": "משולש האבחון",
    "i": "tri",
    "p": "אני מלמדת אותך איך לאבחן את מפת הגוף שלה\nתדע בזמן אמת האם היא נהנית, כמה היא נהנית או שהיא בכלל לא שם דרך הנשימה שלה, תגובות הגוף שלה ושאלת זיהוי קצרה"
  },
  {
    "t": "התאמה אישית לגוף שלה",
    "i": "fit",
    "p": "תגלה איך להתאים כל טכניקה מענגת בדיוק אליה. וגם כשמה שהיא אוהבת משתנה עם השנים, תדע להתאים אותה מחדש בכל פעם, בהתאם לאותו רגע. כך שזה עובד לך לכל החיים בעצם.. אתה מקבל את כל ״החכה״ לא רק את ״הדגים״"
  },
  {
    "t": "פשוט ומהיר",
    "i": "bolt",
    "p": "אלמד אותך איך להרגיע ולעורר אותה בו זמנית\nכך שהיא תוכל גם בכמה דקות להתעורר ולחשוק בך וגם להשתחרר מהמתח של היומיום.. גם אחרי יום עמוס. חוסך לך המון זמן, מאמץ והתנגדויות."
  },
  {
    "t": "למידה מעמיקה של מפת הגוף הנשי",
    "i": "map",
    "p": "תכיר 10 האזורים הרגישים בגוף האישה ו־8 נקודות שיא בתוך איבר מינה שרוב הגברים (והאמת גם הנשים) לא מכירים כולל מתי לשנות קצב, עוצמה ולשלב בין האזורים כדי למקסם את התוצאה"
  },
  {
    "t": "טכניקת המולטי־אורגזמה מהטנטרה",
    "i": "spark",
    "p": "תלמד איך להגביר ולהעביר תחושות של עונג ממקום למקום כך שהיא תוכל לחוות תחושות חדשות ושיאים שהיא לא חוותה אף פעם (גם לא איתך)!"
  },
  {
    "t": "מבוסס מחקר ונסיון",
    "i": "proof",
    "p": "תלמד שיטה שכבר הוכיחה את עצמה, מבוססת על מחקרים וגם אלפי זוגות כבר יישמו אותה והרגישו את ההבדל."
  }
]
const ICONS: Record<string, React.ReactNode> = {
  tri: <><path d="M12 4 20 18H4Z" /><circle cx="12" cy="4" r="1.6" /><circle cx="20" cy="18" r="1.6" /><circle cx="4" cy="18" r="1.6" /></>,
  fit: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r=".6" /></>,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7Z" />,
  map: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z M9 4v14 M15 6v14" />,
  spark: <path d="M12 3v4 M12 17v4 M3 12h4 M17 12h4 M6 6l2.5 2.5 M15.5 15.5 18 18 M18 6l-2.5 2.5 M8.5 15.5 6 18" />,
  proof: <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z M8.5 12l2.5 2.5 4.5-5" />,
}

export default function Page() {
  return (
    <>
      <WwHero cta={<Btn href="#" variant="copper" arrow={false}>זה בול מה שאני צריך!</Btn>} />
      <section className="q5">
        <div className="q5-top">
          <span className="q5-glow" aria-hidden="true" />
          <header className="q-head">
            <h2>גם לך קורה שבזמן המגע האינטימי עולות לך שאלות ותהיות?</h2>
          </header>
          <div className="q5-sun" style={{ '--n': QS.length } as React.CSSProperties}>
            <span className="q5-rays" aria-hidden="true" />
            <div className="q5-clip" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span className="q5-kbw"><img className="q5-kb" src="/assets/img/ww-q5-couple2.webp" alt="" /></span>
            </div>
            <ul>
              {QS.map((q, i) => {
                // even ring around the clip: clockwise from top-right
                const a = ((i * 360) / QS.length + 180 / QS.length) * (Math.PI / 180)
                return <li key={q} style={{ '--i': i, '--x': Math.sin(a).toFixed(3), '--y': (-Math.cos(a)).toFixed(3) } as React.CSSProperties}>{q}</li>
              })}
            </ul>
          </div>
        </div>
        <div className="q5-talk">
          <div className="q5-say">
            <div className="q5-after">
              <p><b>השאלות האלה</b>, או לפחות חלקן, בטח מסתובבות לך בראש.</p>
              <p>ולא סתם, אתה כנראה מרגיש <b>שאפשר יותר...<br />שיש עוד תחושות, עונג ואפשרויות שטרם חקרת.</b></p>
              <p>בין אם אתה מרגיש <b>שהתשוקה ביניכם דעכה</b> והסקס כבר הפך צפוי ובנאלי, ובין אם כבר <b>עובד לכם נהדר ביחד</b>,<br />יש עוד עולם שלם של מיניות לגלות <span className="q5-wow" aria-hidden="true">🤩</span></p>
            </div>
            <p className="q5-punch">
              <span className="q5-punch-after"><span>וכשתגלה אותו, היא תבקש שלא תפסיק!<svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M396 12C300 3 120 2 4 13" /></svg></span></span>
            </p>
          </div>
          <div className="q5-tal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/tal-green-cut.webp" alt="טל רומן" loading="lazy" />
            {/* her forearm again, over the dress, so it rests on the gold line */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="q5-tal-arm" src="/assets/img/tal-green-arm2.webp" alt="" aria-hidden="true" loading="lazy" />
          </div>
        </div>
        <div className="q5-band">
          <WwArcLine text="וכשתגלה אותו, היא תבקש שלא תפסיק!" anchor=".q5-say .q5-after" />
          <svg className="q5-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="fill" d="M0 70C360 10 1080 10 1440 70V120H0Z" />
            <path className="line" d="M-10 72C360 12 1080 12 1450 72" />
          </svg>
          <div className="q5-band-in">
            <header className="q-head q5-band-head">
              <h2>
                רוב הגברים (וגם רוב הנשים) מעולם לא למדו איך המיניות הנשית{' '}
                <em className="op3-real">באמת<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M196 10C120 2 50 4 4 14" /></svg></em> פועלת
              </h2>
              <p>לא ברמה הפיזיולוגית, לא ברמה הרגשית, ולא ברמה האינטימית היומיומית.</p>
            </header>
            <div className="q5-gain">
              <h3>למה שווה לך ללמוד את זה לעומק?</h3>
              <p className="q5-gain-lead">היכרות עמוקה יותר עם מה שמעורר אותה ומה נעים לה יכולה לפתוח בפניך עולם חדש:</p>
              <ul>{GAINS.map((g) => <li key={g}>{g}</li>)}</ul>
              {/* Tal 27.12: a few warm, intimate moments from the massage page – the section feels alive */}
              <div className="q5-moments" aria-hidden="true">
                {/* eslint-disable @next/next/no-img-element */}
                <figure className="m1"><img src="/assets/img/ww-ms-neck.webp" alt="" loading="lazy" /></figure>
                <figure className="m2"><video src="/assets/video/ww-ms-back.mp4" poster="/assets/img/ww-ms-back-poster.webp" autoPlay muted loop playsInline preload="none" /></figure>
                <figure className="m3"><img src="/assets/img/ww-ms-couple.webp" alt="" loading="lazy" /></figure>
                {/* eslint-enable @next/next/no-img-element */}
              </div>
              <p className="q5-gain-sum">וכשטוב לכם במיטה, זה כמובן מורגש בכל הזוגיות:<br />ביומיום, בתקשורת ובחיבור ביניכם.</p>
              <div className="q5-buy">
                <Btn href="#" variant="copper" arrow={false}>אני רוצה להכיר לעומק את מיניות האישה!</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── why it really works (Tal 27.12) – wording from her own paid landing page, waiting for her final text ── */}
      <section className="q7" aria-labelledby="q7-h">
        <header className="q7-head">
          <h2 id="q7-h">למה זו שיטה ש<em>באמת</em> עובדת?</h2>
          <p>כי בשיטה הזו, שכבר העברתי לאלפי גברים וזוגות מרוצים, יש כמה ״סודות״ שהופכים אותה למאוד אפקטיבית וכמעט בלי מאמץ וזמן ממך:</p>
        </header>
        <ul className="q7-grid">
          {WHY.map((w) => (
            <li key={w.t}>
              <span className="q7-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{ICONS[w.i]}</svg></span>
              <h3>{w.t}</h3>
              <p>{w.p}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── what he learns: the six chapters as a journey along a gold thread ── */}
      <section className="q6" aria-labelledby="q6-h">
        <header className="q6-head">
          <h2 id="q6-h">מגיעות לך תוצאות אמיתיות, שעושות הבדל.</h2>
          <p className="q6-stars" role="img" aria-label="5 כוכבים">{[0, 1, 2, 3, 4].map((s) => <svg key={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>)}</p>
          <p className="q6-lead">אז בניתי את הקורס ככה, כדי שתוכל לתרגל את הטכניקות כבר בערב הקרוב שלכם:</p>
          <ul className="q6-chips">
            <li>7 פרקים</li>
            <li>כ־13 דקות לפרק</li>
            <li>תרגולים פרקטיים</li>
            <li>הדגמות מעשיות על דוגמנית 🎥</li>
          </ul>
          <p className="q6-when">זה מה שתקבל בכל פרק:</p>
        </header>
        <ol className="q6-path">
          {CHAPTERS.map((m, i) => (
            <li key={m.t} className="q6-ch">
              {m.sep && <span className="q6-sep">{m.sep}</span>}
              <div className="q6-pic">
                <div className="q6-scr">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/img/ww-sm-ch${i + 1}.webp`} alt={`מתוך פרק ${i + 1} בקורס`} loading="lazy" />
                  <span className="q6-band">פרק #{i + 1}</span>
                </div>
                <span className="q6-base" aria-hidden="true" />
              </div>
              <span className="q6-dot" aria-hidden="true">{i + 1}</span>
              <div className="q6-txt">
                <span className="q6-n">פרק {i + 1}</span>
                <h3>{m.t}</h3>
                <p dangerouslySetInnerHTML={{ __html: m.p }} />
              </div>
            </li>
          ))}
        </ol>
        <div className="q6-cta">
          <Btn href="#" variant="copper" arrow={false}>טל, אני בפנים</Btn>
        </div>
      </section>

      {/* ── what men say (Tal 27.12) ── */}
      {(
        <section className="q8" aria-labelledby="q8-h">
          <svg className="q8-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="fill" d="M0 70C360 10 1080 10 1440 70V120H0Z" />
            <path className="line" d="M-10 72C360 12 1080 12 1450 72" />
          </svg>
          <div className="q8-in">
            <h2 id="q8-h">תראה מה משתתפים כמוך מספרים על השיטה</h2>
            <div className="q8-rows">
              {[[0, 1, 2, 14, 3, 4, 5, 16, 6].map((k) => [REVIEWS[k], k] as const), [7, 15, 8, 9, 10, 11, 12, 13].map((k) => [REVIEWS[k], k] as const)].map((row, r) => (
                <div key={r} className={`q8-row${r ? ' rev' : ''}`}>
                  <div className="q8-track">
                    {[...row, ...row].map(([[w, h], n], k) => (
                      <figure key={k} className="q8-card" style={h / w > 0.8 ? { width: Math.round(300 * w / h) } : undefined} aria-hidden={k >= row.length || undefined}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/assets/img/ww-rev${n + 1}.webp`} width={w} height={h} alt={k < row.length ? 'צילום מסך של המלצה על הקורס' : ''} loading="lazy" />
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="q8-cta">
              <Btn href="#" variant="copper" arrow={false}>זה בול מה שאני צריך!</Btn>
            </div>
          </div>
        </section>
      )}

      {/* ── a taste: the full first chapter (Tal 27.12 – the chapter itself, without the two different openings) ── */}
      <section className="q9" aria-labelledby="q9-h">
        <svg className="q9-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill" d="M0 70C360 10 1080 10 1440 70V120H0Z" />
          <path className="line" d="M-10 72C360 12 1080 12 1450 72" />
        </svg>
        <div className="q9-in">
          <h2 id="q9-h">טעימה ממה שמחכה לך בקורס</h2>
          <div className="q9-frame">
            <WwVideo src="/assets/video/ww-ch1-v3.mp4" poster="/assets/img/ww-ch1-poster3.webp" label="פרק 1: מה הכי מעורר נשים לאורך זמן?" />
          </div>
          <div className="q9-cta">
            <Btn href="#" variant="copper" arrow={false}>אני רוצה להיות המאהב המושלם!</Btn>
          </div>
        </div>
      </section>

      {/* ── Tal 27.12: the closed WhatsApp group – shown as a bonus card ── */}
      <section className="q10" aria-labelledby="q10-h">
        <p className="q10-pre">וכמובן, אי אפשר גם בלי בונוס שווה <span className="q10-wink" aria-hidden="true">😉</span></p>
        <div className="q10-card">
          <div className="q10-tx">
            <h2 id="q10-h">הידעת? יש לנו גם קבוצת ווצאפ סגורה למשתתפי הקורס</h2>
            <p className="q10-sub">(ואתה בוחר אם לקחת בה חלק)</p>
            <p>מיד לאחר ההרשמה תקבל לינק הצטרפות לקבוצה שבה אפשר לשאול אותי שאלות בנוגע לתכני הקורס ולקבל מענה נוסף, עוד ידע והכוונה.</p>
            <p>גם אם הצטרפת, אין חובה להיות פעיל - אתה יכול להישאר איתנו גם כשותף שקט, ללמוד ולדעת, כמה שרק תרצה.</p>
          </div>
          <div className="q10-phone" aria-hidden="true">
            <div className="q10-scr">
              <span className="q10-notch" />
              <div className="q10-sb"><span>18:30</span><span className="q10-bat"><i /></span></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/img/ww-wa-chat.webp" alt="" loading="lazy" />
              <span className="q10-home" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Tal 27.12: who it's for / who it's less for – lines from the massage landing page ── */}
      <section className="q11" aria-labelledby="q11-h">
        <svg className="q11-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill" d="M0 100V60C360 0 1080 0 1440 60V100Z" />
          <path className="line" d="M-10 62C360 2 1080 2 1450 62" />
        </svg>
        <div className="q11-in">
          <h2 id="q11-h">זה בול בשבילך אם:</h2>
          <ul className="q11-yes">
            {FIT_YES.map((t) => (
              <li key={t}>
                <span className="q11-mk" aria-hidden="true">✔</span>
                <p>{t}</p>
              </li>
            ))}
          </ul>
          <div className="q11-no">
            <h3>וזה כנראה פחות בשבילך אם:</h3>
            <ul>
              {FIT_NO.map(([b, r]) => (
                <li key={b}><span className="q11-x" aria-hidden="true">✘</span><span><b>{b}</b>{r}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <svg className="q11-curve bot" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill" d="M0 0V40C360 100 1080 100 1440 40V0Z" />
          <path className="line" d="M-10 38C360 98 1080 98 1450 38" />
        </svg>
      </section>

      {/* ── Tal 27.12: who I am – short, with photos (text from the massage landing page) ── */}
      <section className="q12" aria-labelledby="q12-h">
        <div className="q12-in">
          <div className="q12-pics">
            {/* eslint-disable @next/next/no-img-element */}
            <span className="q12-blob" aria-hidden="true" /><span className="q12-blob-line" aria-hidden="true" />
            <figure className="q12-main q12-cut"><img src="/assets/img/ww-me-shirt-cut.webp" alt="טל רומן" loading="lazy" /></figure>
            {/* eslint-enable @next/next/no-img-element */}
          </div>
          <div className="q12-tx">
            <h2 id="q12-h">מי אני ולמה שתקשיב לי?</h2>
            <p className="q12-hi">נעים מאוד, אני <b>טל רומן</b>.</p>
            <p>אני מנחה, מרצה ומלווה בתחומי היחסים והמיניות הבריאה כבר <b>מעל לעשור</b>.</p>
            <p>לאורך השנים הנחיתי סדנאות וקורסים, וליוויתי <b>עשרות אלפי גברים, נשים וזוגות</b> בארץ ובחו"ל שהרגישו שמשהו במיטה כבר לא עובד כמו פעם, ורצו להחזיר את התשוקה, את הקרבה ואת החשק.</p>
            <p>עליתי על במות של כנסים מקצועיים מול אלפי אנשים, הנחיתי בפסטיבלים בארץ ובעולם, ודיברתי על זה גם באתרי החדשות הגדולים בארץ וברשתות החברתיות.</p>
          </div>
        </div>
        <div className="q12-shots">
          {/* eslint-disable @next/next/no-img-element */}
          <figure><img src="/assets/img/ww-me-ynet.webp" alt="טל באולפן ynet live" loading="lazy" /></figure>
          <figure><img src="/assets/img/ww-me-hall.webp" alt="טל מרצה מול אולם מלא" loading="lazy" /></figure>
          <figure><img src="/assets/img/ww-me-stage.webp" alt="טל מרצה בכנס" loading="lazy" /></figure>
          <figure className="mag"><img src="/assets/img/ww-me-laisha3.webp" alt="כתבה על טל במגזין לאשה" loading="lazy" /></figure>
          {/* eslint-enable @next/next/no-img-element */}
        </div>
        <div className="q12-press">
          <p>התארחתי גם ב:</p>
          <div className="q12-logos">
            {['keshet12', 'mako', 'kan11', 'ynet', 'at', 'laisha', 'sexapil', 'sheee', '102fm'].map((l) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={l} src={`/assets/img/logos/${l}.webp`} alt={l} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* Tal 27.12: one stage for "עכשיו תורך" + the offer – the rays turn behind both */}
      <div className="q1513">
      {/* ── Tal 27.12: the close ── */}
      <section className="q15" aria-labelledby="q15-h">
        <div className="q15-in">
          <h2 id="q15-h">עכשיו <em>תורך</em></h2>
          <p>הצטרף לאלפי גברים וזוגות שכבר נהנים מתשוקה, חיבור ועונג עוצמתיים בזוגיות שלהם</p>
          <Btn href="#" variant="copper" arrow={false}>לרכישת הקורס</Btn>
        </div>
      </section>

      {/* ── Tal 27.12: the offer – price, what's included, guarantee ── */}
      <section className="q13" aria-labelledby="q13-h">
        <svg className="q13-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill" d="M0 100V60C360 0 1080 0 1440 60V100Z" />
          <path className="line" d="M-10 62C360 2 1080 2 1450 62" />
        </svg>
        <div className="q13-card">
          <div className="q13-why">
            <p>סדנה זוגית או כמה פגישות<br />אצל מטפל/ת זוגי/ת<br />יכולות לעלות <b>מאות ואלפי שקלים.</b></p>
            <p>ורוב הגברים בכלל לא מגיעים לשם,<br />כי <span className="hl">קשה לשכנע אותה ללכת.</span></p>
            <p>את הקורס הזה <b>אתה רואה לבד,</b><br />בזמן שלך, בפרטיות מלאה,<br />ומיישם כבר הערב.</p>
          </div>
          <h2 id="q13-h">אז כמה זה עולה?</h2>
          <p className="q13-price"><span className="lead">עכשיו במחיר מיוחד של רק</span><span className="now">389 ש״ח</span><span className="pay3">בתשלום אחד, או 10 תשלומים של 38.90 ש״ח בלבד</span><span className="was">במקום <span className="old">699 ש״ח<i aria-hidden="true" /></span></span></p>
          <WwOrderForm />
          <div className="q13-guard">
            <span className="q13-seal" aria-hidden="true"><b>100%</b><small>אחריות</small></span>
            <p><b>100% אחריות!</b> אני מאוד מאמינה בהדרכות האלו וההשפעה שלהן לטובה על חיי המין והקשרים שלך עם נשים. לכן אני נותנת לך אחריות מלאה עליה ל-14 ימים!<br />כלומר במידה ועברת על כל התכנים בהדרכה ולא מצאת איך אתה יכול להתקדם איתה ביחסים אני מחזירה לך את כל הכסף (פחות עמלת הסליקה)</p>
          </div>
        </div>
      </section>

      </div>

      {/* ── Tal 27.12: questions and answers ── */}
      <section className="q14" aria-labelledby="q14-h">
        <div className="q14-in">
          <h2 id="q14-h">שאלות ותשובות</h2>
          <div className="q14-list">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<i aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tal 27.12: last call after the FAQ ── */}
      <section className="q16" aria-labelledby="q16-h">
        <video className="q16-bg" src="/assets/video/ww-ms-back.mp4" poster="/assets/img/ww-ms-back-poster.webp" autoPlay muted loop playsInline preload="none" aria-hidden="true" />
        <span className="q16-glow" aria-hidden="true" />
        <span className="q16-sparks" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</span>
        <div className="q16-in">
          <h2 id="q16-h">מוכן להיות המאהב שתמיד חלמת להיות??</h2>
          <p className="q16-hand-w"><span className="q16-hand">בוא נתחיל <span dir="ltr">:)</span></span></p>
          <Btn href="#" variant="copper" arrow={false}>טל, אני בפנים</Btn>
          <p className="q16-g"><span aria-hidden="true">✔</span> 100% אחריות ל-14 ימים</p>
        </div>
      </section>

    </>
  )
}
