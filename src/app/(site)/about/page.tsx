import type { Metadata } from 'next'

const TITLE = 'על טל רומן'
const DESC = 'הכל התחיל מטיפ-טיפה סקרנות. הסיפור של טל רומן – מנטורית ליחסים ואינטימיות בריאה, מהודו וקופנגן ועד אלפי נשים, גברים וזוגות.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: 'https://www.talroman.com/about' },
  openGraph: { title: `${TITLE} | טל רומן`, description: DESC, url: 'https://www.talroman.com/about', locale: 'he_IL', type: 'profile', images: ['/assets/img/wide-1.webp'] },
}

export default function AboutPage() {
  return (
    <main id="main">
        <section className="ahero drop-hero">
          <div className="stick">
            <div className="world">
              <div className="shift" data-pool="">
                <img data-fx="0.5" data-fy="0.245" src="/assets/img/wide-1.webp" alt="טל רומן בשדה" className="on" fetchPriority="high" />
                <img data-fx="0.518" data-fy="0.314" data-src="/assets/img/wide-3.webp" alt="" />
                <img data-fx="0.516" data-fy="0.261" data-src="/assets/img/wide-4.webp" alt="" />
                <img data-fx="0.488" data-fy="0.24" data-src="/assets/img/wide-2.webp" alt="" />
              </div>
              <span className="dusk"></span>
            </div>
            <span className="ring r1" aria-hidden="true"></span>
            <span className="ring r2" aria-hidden="true"></span>
            <span className="ring r3" aria-hidden="true"></span>
            <svg className="drop" viewBox="0 0 40 56" aria-hidden="true">
              <defs>
                <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#E8A87C" />
                  <stop offset="1" stopColor="#A3313D" />
                </linearGradient>
              </defs>
              <path d="M20 2C20 2 4 24 4 36a16 16 0 0 0 32 0C36 24 20 2 20 2z" fill="url(#dg)" />
            </svg>
            <div className="acopy intro">
              <p className="kicker rv">על טל רומן</p>
              <h1 className="h-l" data-split=""><span className="split-l" style={{ animationDelay: "0.00s" }}>הכל</span>{" "}<span className="split-l" style={{ animationDelay: "0.09s" }}>התחיל</span>{" "}<span className="split-l" style={{ animationDelay: "0.18s" }}>מטיפ-טיפה</span>{" "}<span className="split-l" style={{ animationDelay: "0.27s" }}>סקרנות.</span></h1>
              <div className="lead rv d2">
                <p>
                  מצד אחד הרצון בחופש מיד אחרי הצבא, ומצד שני הדרייב לעבוד עם אנשים. עבדתי בחינוך מיוחד וכסייעת בגן, נרשמתי ללימודי חינוך מיוחד מורכב בשילוב תרפיה בעזרת בעלי חיים ואפילו טסתי לאפריקה כדי לשלב טיול ועבודה.
                </p>
                <p>
                  באותו טיול נחשפתי לראשונה לעולם הרוח, הוקסמתי ממנו ונשבתי איתו עד להודו, שם גיליתי את הטנטרה ככלי עוצמתי למיניות, וגם להתפתחות אישית.
                </p>
              </div>
            </div>
            <div className="acopy world-copy" aria-hidden="false">
              <span className="num">02</span>
              <h2>יצאתי לראות עולם, וגיליתי עולם שלם בתוכי.</h2>
              <p>
                בהדרגה פגשתי בי צדדים חדשים ומפתיעים ועם התהליך ההתפתחותי הגעתי לקופנגן, תאילנד - שם חברתי לקהילה בינלאומית שעוסקת בחקר המיניות. למדתי מטובי המורות והמורים, פגשתי גישות שונות ורכשתי ידע משמעותי שאיתו חזרתי לארץ.
              </p>
            </div>
          </div>
        </section>
        <section className="story" id="story">
          <article className="chap">
            <div className="copy-c rv">
              <span className="num" aria-hidden="true">03</span>
              <h2>היה לי ברור במה אעסוק מכאן.</h2>
              <p>
                למדתי פסיכותרפיה גופנית ועבודה עם טראומה, ועברתי הכשרות בשיטות האקומי ואומניתרפיה, לצד הכשרות נוספות במיניות ובעבודה רגשית. במשך שנתיים ניהלתי את פעילותו של שחר כספי, ובמקביל השתתפתי בסדנאותיו והמשכתי ללמוד ולהעמיק.
              </p>
              <p>
                עברתי גם הכשרה שנתית אצל מרגנית ארז לעבודה עם נוער בחינוך מיני, ועבדתי עם ילדים ובני נוער בבתי ספר.
              </p>
              <p className="strong">ועם הזמן דרכי התגבשה:</p>
              <p>
                שילוב ידע מעולמות הגופנפש בעולמות המיניות והטנטרה. הלחם עוצמתי וייחודי בין מערבי ואלטרנטיבי, ששואב את הטוב משני העולמות ומוביל כל אחת ואחד לחיבורים בריאים וחיוביים.
              </p>
            </div>
            <div className="big reveal-img">
              <img data-fx="0.531" data-fy="0.28" src="/assets/img/big-311.webp" alt="" loading="lazy" data-par="-.06" />
              <div className="small">
                <img data-fx="0.361" data-fy="0.275" src="/assets/img/ab-7.webp" alt="" loading="lazy" />
              </div>
            </div>
          </article>
          <article className="chap">
            <div className="copy-c rv">
              <span className="num" aria-hidden="true">04</span>
              <h2>מה שמתגלה במיטה, ממשיך איתנו לחיים עצמם.</h2>
              <p>
                מיניות מפגישה אותנו עם מקומות רגישים במיוחד: בושה, פחד, כמיהה, חוסר מימוש, תשוקות חבויות, זיכרונות וגם צרכים שלא תמיד מקבלים ביטוי.
              </p>
              <p>
                כשאנחנו מגלים מה נעים ומספק אותנו במיטה, אנחנו לומדים לתת לזה מקום גם בחיים: להקשיב לגוף, לבטא רצונות, להרגיש בנוח עם הגבולות שלנו ולדעת ליהנות. להבין את המקומות שבהם אנחנו מרצים, משתתקים, נבוכים או חוששים, ובדרך להכיר גם את החוזקות, היכולות והרצונות הכי כמוסים שלנו.
              </p>
              <p className="strong">מיניות היא הכלי המופלא ביותר להיכרות מעמיקה עם עצמנו ולהגעה לחיים מספקים מכל הבחינות.</p>
            </div>
            <div className="big reveal-img">
              <img data-fx="0.42" data-fy="0.179" src="/assets/img/big-671.webp" alt="" loading="lazy" data-par="-.06" />
              <div className="small">
                <img data-fx="0.5" data-fy="0.3" src="/assets/img/ab-couple.webp" alt="טל ואסף" loading="lazy" />
              </div>
            </div>
          </article>
          <article className="chap">
            <div className="copy-c rv">
              <span className="num" aria-hidden="true">05</span>
              <h2>הסקרנות שלי הפכה למפגשים משפיעים ומצמיחים מול אלפי אנשים.</h2>
              <p>
                כיום אני מנטורית למיניות ואינטימיות בריאה, מלווה אלפי אנשים בארץ ובעולם באופן אישי וקבוצתי, בסדנאות, קורסים ומרחבים קהילתיים, ומנגישה את היכולת לחקור ולגלות על עצמנו דרך חוויות אינטימיות.
              </p>
              <p>
                בנוסף אני כותבת ומדברת על מיניות ויחסים בתקשורת וברשתות. הנחיתי בבלוג הוידאו &quot;שניים לעונג&quot; ב-Ynet, התארחתי בכאן 11 ובערוץ 12 וכתבתי במקומות כמו מאקו, וואלה ומגזין &quot;את&quot;.
              </p>
              <p>
                יסדתי ואני מנהלת את קהילות מתחברים ומתחברות שבהן יותר מ-22,000 נשים וגברים שלומדים, משתפים ומשוחחים על מיניות ויחסים.
              </p>
            </div>
            <div className="big reveal-img">
              <img data-fx="0.62" data-fy="0.179" src="/assets/img/big-158.webp" alt="" loading="lazy" data-par="-.06" />
              <div className="small">
                <img data-fx="0.5" data-fy="0.35" src="/assets/img/v-1.webp" alt="" loading="lazy" />
              </div>
            </div>
          </article>
        </section>
        <section className="finale">
          <div className="wrap rv">
            <h2 className="h-l">
              {"ועכשיו, מעניין אותי לדעת לאן הסקרנות "}
              <span className="hand">תיקח אותך מכאן</span>
            </h2>
            <p className="lead">
              אולי יש משהו שמתחשק לך לשנות או שתמיד רצית לנסות ומעולם לא העזת. אולי בא לך לתבל את הזוגיות או לגלות דברים על עצמך.
            </p>
            <p className="lead">
              אני מזמינה אותך לעקוב אחר יצר הסקרנות הבריא הזה, לתת לו מקום לרגע, ולהפתיע את עצמך עם תובנות חדשות ומלהיבות לחיים מספקים הרבה יותר.
            </p>
          </div>
        </section>
    </main>
  )
}
