import type { Metadata } from 'next'
import Link from 'next/link'
import { PersonJsonLd, WebsiteJsonLd } from '@/components/JsonLd'

const TITLE = 'טל רומן | מנטורית ליחסים ואינטימיות בריאה'
const DESC = 'מיניות היא כלי מדהים ליצירת חיים מלאי תשוקה וחיבור. טל רומן – מנטורית ליחסים ואינטימיות בריאה.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: 'https://www.talroman.com' },
  openGraph: { title: TITLE, description: DESC, url: 'https://www.talroman.com', locale: 'he_IL', type: 'website', images: ['/assets/img/hero-1.webp'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/assets/img/hero-1.webp'] },
}

export default function HomePage() {
  return (
    <main id="main">
      <PersonJsonLd />
      <WebsiteJsonLd />
      <section className="hero hero2">
        <div className="hero-in">
          <div className="hero-copy">
            <p className="eyebrow rv">טל רומן | מנטורית ליחסים ואינטימיות בריאה</p>
            <h1>
              <span className="l1" data-split=""><span className="split-l" style={{ animationDelay: "0.00s" }}>החיים</span>{" "}<span className="split-l" style={{ animationDelay: "0.09s" }}>יכולים</span>{" "}<span className="split-l" style={{ animationDelay: "0.18s" }}>להיות</span></span>
              <span className="l2 pop">
                <span className="pr">(</span>
                הרבה!
                <span className="pr">)</span>
              </span>
              <span className="l3" data-split="" data-delay="3"><span className="split-l" style={{ animationDelay: "0.27s" }}>יותר</span>{" "}<span className="split-l" style={{ animationDelay: "0.36s" }}>מספקים</span></span>
            </h1>
            <h2 className="rv d2">המיניות שלך היא הדרך</h2>
            <p className="lead rv d3">
              מיניות היא כלי מדהים ליצירת חיים מלאי תשוקה וחיבור. דרכה אנחנו פוגשים את עצמנו, מתפתחים ומשדרגים את היחסים - ונהנים גם מכל העונג, המשחק והכיף שבדרך.
            </p>
            <a className="btn rv d4" href="#gift">
              <span className="lbl" data-t="למתנה מיוחדת ממני"><span>למתנה מיוחדת ממני</span></span>
              <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20 12H4m6-6-6 6 6 6" />
              </svg>
            </a>
          </div>
          <div className="arch" aria-hidden="false">
            <span className="halo" aria-hidden="true"></span>
            <div className="frame big" data-pool="">
              <img data-fx="0.474" data-fy="0.312" src="/assets/img/hero-1.webp" alt="טל רומן" className="on" fetchPriority="high" />
              <img data-fx="0.502" data-fy="0.245" data-src="/assets/img/hero-3.webp" alt="" />
              <img data-fx="0.516" data-fy="0.288" data-src="/assets/img/hero-4.webp" alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="media" id="after-hero" aria-label="בתקשורת">
        <div className="marquee arc" data-dir="1">
          <div className="track">
            <Link className="item" href="/media">
              <img src="/assets/img/media-1.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" href="/media">
              <img src="/assets/img/media-2.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" href="/media">
              <img src="/assets/img/media-3.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" href="/media">
              <img src="/assets/img/media-4.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" href="/media">
              <img src="/assets/img/media-5.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" href="/media">
              <img src="/assets/img/media-6.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" href="/media">
              <img src="/assets/img/media-7.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" href="/media">
              <img src="/assets/img/media-8.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-1.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-2.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-3.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-4.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-5.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-6.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-7.webp" alt="" decoding="async" />
            </Link>
            <Link className="item" aria-hidden="true" tabIndex={-1} href="/media">
              <img src="/assets/img/media-8.webp" alt="" decoding="async" />
            </Link>
          </div>
        </div>
        <div className="wrap logos rv" aria-label="הופעות בתקשורת">
          <ul>
            <li className="sq">
              <img src="/assets/img/logos/keshet12.webp" alt="קשת 12" />
            </li>
            <li className="">
              <img src="/assets/img/logos/mako.webp" alt="mako" />
            </li>
            <li className="">
              <img src="/assets/img/logos/kan11.webp" alt="כאן 11" />
            </li>
            <li className="">
              <img src="/assets/img/logos/ynet.webp" alt="ynet" />
            </li>
            <li className="sq">
              <img src="/assets/img/logos/at.webp" alt="מגזין את" />
            </li>
            <li className="">
              <img src="/assets/img/logos/sheee.webp" alt="Sheee וואלה" />
            </li>
            <li className="">
              <img src="/assets/img/logos/102fm.webp" alt="102FM" />
            </li>
            <li className="">
              <img src="/assets/img/logos/chicklist.webp" alt="Chick List" />
            </li>
          </ul>
        </div>
        <div className="wrap media-cta">
          <Link className="btn" href="/media">
            <span className="lbl" data-t="לכל הכתבות והראיונות"><span>לכל הכתבות והראיונות</span></span>
            <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20 12H4m6-6-6 6 6 6" />
            </svg>
          </Link>
        </div>
      </section>
      <section className="benefits">
        <div className="wrap">
          <h2 className="h-m intro rv">
            {"מיניות, על כל צורותיה, יכולה להעשיר את החיים שלך "}
            <span className="hand end">בכל כך הרבה דרכים:</span>
          </h2>
          <div className="sun">
            <ul className="col-a">
              <li className="rv d1">להכיר את עצמך לעומק, והרבה יותר טוב</li>
              <li className="rv d2">לתת מילים לפנטזיות שלך ולמה שמסקרן אותך</li>
              <li className="rv d3">לבחור לחקור, להתנסות ולהגשים רק את מה שעושה לך טוב</li>
              <li className="rv d4">
                {"ליהנות מהדרך לשיא בעזרת חוויות חדשות "}
                <span className="pr">(</span>
                ולפעמים גם בעזרת טריקים ישנים
                <span className="pr">)</span>
              </li>
            </ul>
            <div className="sun-core rv">
              <span className="blob" style={{ width: "520px", height: "520px", background: "radial-gradient(circle,rgba(201,84,92,.25),transparent 65%)", inset: "-20%" }}></span>
              <svg className="rays" viewBox="0 0 500 500" aria-hidden="true">
                <line x1="474.0" y1="250.0" x2="486.0" y2="250.0" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="493.1" cy="271.2" r="3.4" fill="#C9545C" />
                <line x1="464.7" y1="287.9" x2="496.2" y2="293.4" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="460.5" y1="326.6" x2="471.8" y2="330.7" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="438.8" y1="359.0" x2="466.5" y2="375.0" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <circle cx="449.9" cy="389.9" r="3.4" fill="#C9545C" />
                <line x1="421.6" y1="394.0" x2="430.8" y2="401.7" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="390.1" y1="417.0" x2="410.7" y2="441.5" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="362.0" y1="444.0" x2="368.0" y2="454.4" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="353.2" cy="471.1" r="3.4" fill="#C9545C" />
                <line x1="324.6" y1="454.9" x2="335.5" y2="484.9" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="288.9" y1="470.6" x2="291.0" y2="482.4" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="250.0" y1="468.0" x2="250.0" y2="500.0" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <circle cx="228.8" cy="493.1" r="3.4" fill="#C9545C" />
                <line x1="211.1" y1="470.6" x2="209.0" y2="482.4" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="175.4" y1="454.9" x2="164.5" y2="484.9" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="138.0" y1="444.0" x2="132.0" y2="454.4" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="110.1" cy="449.9" r="3.4" fill="#C9545C" />
                <line x1="109.9" y1="417.0" x2="89.3" y2="441.5" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="78.4" y1="394.0" x2="69.2" y2="401.7" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="61.2" y1="359.0" x2="33.5" y2="375.0" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <circle cx="28.9" cy="353.2" r="3.4" fill="#C9545C" />
                <line x1="39.5" y1="326.6" x2="28.2" y2="330.7" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="35.3" y1="287.9" x2="3.8" y2="293.4" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="26.0" y1="250.0" x2="14.0" y2="250.0" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="6.9" cy="228.8" r="3.4" fill="#C9545C" />
                <line x1="35.3" y1="212.1" x2="3.8" y2="206.6" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="39.5" y1="173.4" x2="28.2" y2="169.3" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="61.2" y1="141.0" x2="33.5" y2="125.0" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <circle cx="50.1" cy="110.1" r="3.4" fill="#C9545C" />
                <line x1="78.4" y1="106.0" x2="69.2" y2="98.3" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="109.9" y1="83.0" x2="89.3" y2="58.5" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="138.0" y1="56.0" x2="132.0" y2="45.6" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="146.8" cy="28.9" r="3.4" fill="#C9545C" />
                <line x1="175.4" y1="45.1" x2="164.5" y2="15.1" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="211.1" y1="29.4" x2="209.0" y2="17.6" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="250.0" y1="32.0" x2="250.0" y2="0.0" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <circle cx="271.2" cy="6.9" r="3.4" fill="#C9545C" />
                <line x1="288.9" y1="29.4" x2="291.0" y2="17.6" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="324.6" y1="45.1" x2="335.5" y2="15.1" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="362.0" y1="56.0" x2="368.0" y2="45.6" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="389.9" cy="50.1" r="3.4" fill="#C9545C" />
                <line x1="390.1" y1="83.0" x2="410.7" y2="58.5" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <line x1="421.6" y1="106.0" x2="430.8" y2="98.3" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="438.8" y1="141.0" x2="466.5" y2="125.0" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
                <circle cx="471.1" cy="146.8" r="3.4" fill="#C9545C" />
                <line x1="460.5" y1="173.4" x2="471.8" y2="169.3" stroke="#6E2A35" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="464.7" y1="212.1" x2="496.2" y2="206.6" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="ring"></span>
              <span className="ring r2"></span>
              <div className="photo">
                <img data-fx="0.515" data-fy="0.26" src="/assets/img/benefits.webp" alt="טל בשדה, ידיים פרושות" loading="lazy" />
              </div>
            </div>
            <ul className="col-b">
              <li className="rv d2">לגרום לך להשתוקק למפגש הבא, למבט, למגע ולתחושה</li>
              <li className="rv d3">לחיות בסיפוק, שחרור והנאה, גם בתקופות עמוסות ולחוצות יותר</li>
              <li className="rv d4">להשתמש בתשוקה ובאינטימיות כמקור להעצמה וביטוי עצמי</li>
            </ul>
          </div>
          <div className="outro rv">
            <p className="lead">
              היכולת לחוות חיים מספקים במיטה ובכלל פתוחה לכולם, גם בלי להיות הרפתקנים או נועזים באופן מיוחד. בקורסים, בתהליכי הליווי ובמרחבי הידע שלי מחכים לך תובנות, כלים ודרכים חדשות להכיר את עצמך וליהנות יותר.
            </p>
            <p className="punch">יש לך גוף שלם לגלות, רצונות לתת להם מקום והרבה טוב שאפשר להרגיש.</p>
          </div>
        </div>
      </section>
      <section className="gift gift-stage" id="gift">
        <div className="g-stick">
          <div className="g-reveal">
            <div className="gift-card">
              <div className="copy">
                <h2 className="h-l">
                  {"כאן בפנים מחכה לך "}
                  <span className="hand">מתנה אישית ממני</span>
                </h2>
                <p>
                  לאורך הדרך יצרתי עשרות מדריכי וידאו, ואני מעניקה לך את אחד מהם במתנה - בהתאמה אישית לפי מה שמתאים לך עכשיו.
                </p>
                <p>
                  שלוש שאלות קצרות יעזרו לי להבין מה מסקרן אותך, מה חשוב לך כאן ועכשיו, ולבחור עבורך מתנה שווה במיוחד.
                </p>
                <Link className="btn red" href="/quiz">
                  <span className="lbl" data-t="כן, אני רוצה מתנה אישית!"><span>כן, אני רוצה מתנה אישית!</span></span>
                  <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </Link>
              </div>
              <div className="cut">
                <img src="/assets/img/soft-wine.webp" alt="טל מחייכת עם כוס יין" loading="lazy" />
              </div>
            </div>
          </div>
          <p className="g-tease" aria-hidden="true">הכנתי לך מתנה שווה</p>
          <div className="box3d" aria-hidden="true">
            <span className="g-glow"></span>
            <span className="sparks">
              <i style={{ "--a": "0deg", "--d": "1" }}></i>
              <i style={{ "--a": "40deg", "--d": "0.8" }}></i>
              <i style={{ "--a": "80deg", "--d": "1.1" }}></i>
              <i style={{ "--a": "120deg", "--d": "0.9" }}></i>
              <i style={{ "--a": "160deg", "--d": "1" }}></i>
              <i style={{ "--a": "200deg", "--d": "0.85" }}></i>
              <i style={{ "--a": "240deg", "--d": "1.1" }}></i>
              <i style={{ "--a": "280deg", "--d": "0.9" }}></i>
              <i style={{ "--a": "320deg", "--d": "1" }}></i>
            </span>
            <div className="cube">
              <i className="f front"></i>
              <i className="f back"></i>
              <i className="f left"></i>
              <i className="f right"></i>
              <i className="f bottom"></i>
              <div className="lid">
                <i className="lf front"></i>
                <i className="lf back"></i>
                <i className="lf left"></i>
                <i className="lf right"></i>
                <i className="lf top"></i>
                <svg className="bow" viewBox="0 0 140 70">
                  <defs>
                    <linearGradient id="bw" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#F6D3A8" />
                      <stop offset=".5" stopColor="#D98B55" />
                      <stop offset="1" stopColor="#A9502F" />
                    </linearGradient>
                  </defs>
                  <path d="M70 58C52 20 14 6 12 30c-2 22 40 28 58 28zm0 0c18-38 56-52 58-28 2 22-40 28-58 28z" fill="url(#bw)" stroke="#8E3F25" strokeWidth="1.2" />
                  <path d="M70 58c-10 4-22 8-30 12M70 58c10 4 22 8 30 12" stroke="url(#bw)" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <circle cx="70" cy="57" r="7" fill="#C9763F" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="courses">
        <div className="wrap">
          <h2 className="h-l rv">
            {"איזה קורס "}
            <span className="hand end">מדבר אליך?</span>
          </h2>
          <div className="lab">
            <div className="tabs" role="tablist">
              <Link className="tab" href="/courses/what-woman-wants" role="tab">
                <h3>מה נשים *באמת* רוצות במיטה?</h3>
                <p>
                  לגברים ששואפים להוביל את האישה שאיתם לעונג שהיא לא חוותה מעולם, ולהרגיש נחשקים ומוערכים כמו שמגיע להם
                </p>
                <span className="go">
                  {"לעמוד הקורס "}
                  <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </span>
                <span className="bar">
                  <i></i>
                </span>
              </Link>
              <Link className="tab" href="/courses/two-for-tantra" role="tab">
                <h3>שניים לטנטרה</h3>
                <p>לזוגות שרוצים לקחת את האינטימיות ביניהם לשלב הבא</p>
                <span className="go">
                  {"לעמוד הקורס "}
                  <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </span>
                <span className="bar">
                  <i></i>
                </span>
              </Link>
              <Link className="tab" href="/courses/what-man-wants" role="tab">
                <h3>מה גברים רוצים במיטה?</h3>
                <p>לנשים שרוצות לסחוף אותו, להעצים את התשוקה ביחד ולגרום לו להיפתח אליהן יותר</p>
                <span className="go">
                  {"לעמוד הקורס "}
                  <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M20 12H4m6-6-6 6 6 6" />
                  </svg>
                </span>
                <span className="bar">
                  <i></i>
                </span>
              </Link>
            </div>
            <div className="device rv">
              <div className="laptop">
                <div className="lid-l">
                  <div className="screen">
                    <div className="ui">
                      <i></i>
                      <i></i>
                      <i></i>
                      <span>SexAcademy</span>
                    </div>
                    <div className="slide">
                      <img data-fx="0.5" data-fy="0.12" src="/assets/img/course-women.webp" alt="" loading="lazy" />
                      <div className="cap">
                        <h4>מה נשים *באמת* רוצות במיטה?</h4>
                        <span className="pl">
                          <svg viewBox="0 0 24 24" fill="#FAF5EF">
                            <path d="M6 4l14 8-14 8z" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="slide">
                      <img data-fx="0.487" data-fy="0.349" src="/assets/img/tantra.webp" alt="" loading="lazy" />
                      <div className="cap">
                        <h4>שניים לטנטרה</h4>
                        <span className="pl">
                          <svg viewBox="0 0 24 24" fill="#FAF5EF">
                            <path d="M6 4l14 8-14 8z" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="slide">
                      <img data-fx="0.36" data-fy="0.339" src="/assets/img/course-men.webp" alt="" loading="lazy" />
                      <div className="cap">
                        <h4>מה גברים רוצים במיטה?</h4>
                        <span className="pl">
                          <svg viewBox="0 0 24 24" fill="#FAF5EF">
                            <path d="M6 4l14 8-14 8z" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <span className="glare"></span>
                  </div>
                </div>
                <div className="base"></div>
              </div>
              <span className="shadow"></span>
            </div>
          </div>
          <div className="crs-cta rv">
            <Link className="btn" href="/sexacademy">
              <span className="lbl" data-t="לכל הקורסים"><span>לכל הקורסים</span></span>
              <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20 12H4m6-6-6 6 6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <section className="about">
        <div className="wrap">
          <div className="pic orbit-pic rv">
            <span className="hey">
              היי :
              <span className="pr">)</span>
            </span>
            <svg className="halo-ring" viewBox="0 0 500 500" aria-hidden="true">
              <defs>
                <linearGradient id="cu" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#E8A87C" />
                  <stop offset=".5" stopColor="#C8603A" />
                  <stop offset="1" stopColor="#9E3B2A" />
                </linearGradient>
              </defs>
              <circle cx="250" cy="250" r="236" fill="none" stroke="url(#cu)" strokeWidth="2.2" strokeDasharray="1180 300" strokeLinecap="round" />
              <circle cx="250" cy="250" r="222" fill="none" stroke="url(#cu)" strokeWidth=".8" opacity=".55" />
              <circle cx="486" cy="250" r="6" fill="#C8603A" />
            </svg>
            <div className="photo">
              <img data-fx="0.474" data-fy="0.312" src="/assets/img/hero-1.webp" alt="טל רומן" loading="lazy" />
            </div>
            <span className="seal">
              <img className="pop" src="/assets/img/logo-art.webp" alt="" />
            </span>
          </div>
          <div className="copy">
            <span className="hey hey-m" aria-hidden="true">
              היי :
              <span className="pr">
                <span className="pr">)</span>
              </span>
            </span>
            <h2 className="h-l rv">
              {"שמחה שהגעת "}
              <span className="hand end">לאתר שלי,</span>
            </h2>
            <div className="rv d1">
              <p>
                אני טל - מנטורית, מנחה ומרצה ליחסים ואינטימיות בריאה, משלבת כלים מעולמות המיניות עם הכשרות בפסיכותרפיה גופנית ובעבודה עם טראומה.
              </p>
              <p>
                לאורך השנים ליוויתי אלפי נשים, גברים וזוגות בארץ ובחו&quot;ל, ואני רואה במיניות את התשובה לחיים של חופש, העצמה, בחירה וסיפוק.
              </p>
              <p>
                אני מאמינה שכשאנחנו מגלים מה עושה לנו טוב, אנחנו לומדים לתת לזה מקום גם בחיים: להקשיב לעצמנו ולגוף שלנו, להתפתח כאנשים וכבני זוג, לבטא את מה שחשוב לנו וכמובן להעז ליהנות.
              </p>
            </div>
            <Link className="btn rv d2" href="/about">
              <span className="lbl" data-t="להיכרות קצת יותר מעמיקה"><span>להיכרות קצת יותר מעמיקה</span></span>
              <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20 12H4m6-6-6 6 6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <section className="tst">
        <div className="wrap">
          <div className="head rv">
            <h2 className="h-l">
              {"המילים שלכם עושות לי "}
              <span className="hand end">טוב על הלב</span>
            </h2>
            <svg className="heart-line" viewBox="0 0 180 40" fill="none" aria-hidden="true">
              <path d="M0 22h58l8-12 8 22 8-16 6 6h8" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path className="beat" d="M112 30c-6-5-12-9-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 6-6 10-12 15z" fill="#A3313D" />
              <path d="M128 22h52" stroke="#A3313D" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="videos">
            <button className="vid rv d1" type="button" aria-label="צפייה בהמלצה">
              <img data-fx="0.49" data-fy="0.327" src="/assets/img/side-8.webp" alt="" loading="lazy" />
              <span className="play">
                <svg className="ringtxt" viewBox="0 0 100 100" aria-hidden="true">
                  <g className="ringchars" fontSize="9.5" fill="#FAF5EF" dominantBaseline="middle">
                    <text x="50" y="8" textAnchor="middle" transform="rotate(0.00 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-10.29 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-20.57 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-30.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-41.14 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-51.43 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-72.00 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-92.57 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-102.86 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-113.14 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-123.43 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-133.71 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-144.00 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-164.57 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-185.14 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-195.43 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-205.71 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-216.00 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-226.29 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-236.57 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-257.14 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-277.71 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-288.00 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-298.29 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-308.57 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-318.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-329.14 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-349.71 50 50)">•</text>
                  </g>
                </svg>
                <span className="core">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4l14 8-14 8z" />
                  </svg>
                </span>
              </span>
              <span className="who">
                שם הממליץ/ה
                <small>המלצה בווידאו</small>
              </span>
            </button>
            <button className="vid rv d2" type="button" aria-label="צפייה בהמלצה">
              <img data-fx="0.5" data-fy="0.207" src="/assets/img/v-2.webp" alt="" loading="lazy" />
              <span className="play">
                <svg className="ringtxt" viewBox="0 0 100 100" aria-hidden="true">
                  <g className="ringchars" fontSize="9.5" fill="#FAF5EF" dominantBaseline="middle">
                    <text x="50" y="8" textAnchor="middle" transform="rotate(0.00 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-10.29 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-20.57 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-30.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-41.14 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-51.43 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-72.00 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-92.57 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-102.86 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-113.14 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-123.43 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-133.71 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-144.00 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-164.57 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-185.14 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-195.43 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-205.71 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-216.00 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-226.29 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-236.57 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-257.14 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-277.71 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-288.00 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-298.29 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-308.57 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-318.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-329.14 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-349.71 50 50)">•</text>
                  </g>
                </svg>
                <span className="core">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4l14 8-14 8z" />
                  </svg>
                </span>
              </span>
              <span className="who">
                שם הממליץ/ה
                <small>המלצה בווידאו</small>
              </span>
            </button>
            <button className="vid rv d3" type="button" aria-label="צפייה בהמלצה">
              <img data-fx="0.499" data-fy="0.148" src="/assets/img/v-3.webp" alt="" loading="lazy" />
              <span className="play">
                <svg className="ringtxt" viewBox="0 0 100 100" aria-hidden="true">
                  <g className="ringchars" fontSize="9.5" fill="#FAF5EF" dominantBaseline="middle">
                    <text x="50" y="8" textAnchor="middle" transform="rotate(0.00 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-10.29 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-20.57 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-30.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-41.14 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-51.43 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-72.00 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-92.57 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-102.86 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-113.14 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-123.43 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-133.71 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-144.00 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-164.57 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-185.14 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-195.43 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-205.71 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-216.00 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-226.29 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-236.57 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-257.14 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-277.71 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-288.00 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-298.29 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-308.57 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-318.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-329.14 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-349.71 50 50)">•</text>
                  </g>
                </svg>
                <span className="core">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4l14 8-14 8z" />
                  </svg>
                </span>
              </span>
              <span className="who">
                שם הממליץ/ה
                <small>המלצה בווידאו</small>
              </span>
            </button>
            <button className="vid rv d4" type="button" aria-label="צפייה בהמלצה">
              <img data-fx="0.247" data-fy="0.232" src="/assets/img/side-1.webp" alt="" loading="lazy" />
              <span className="play">
                <svg className="ringtxt" viewBox="0 0 100 100" aria-hidden="true">
                  <g className="ringchars" fontSize="9.5" fill="#FAF5EF" dominantBaseline="middle">
                    <text x="50" y="8" textAnchor="middle" transform="rotate(0.00 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-10.29 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-20.57 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-30.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-41.14 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-51.43 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-72.00 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-92.57 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-102.86 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-113.14 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-123.43 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-133.71 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-144.00 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-164.57 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-185.14 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-195.43 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-205.71 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-216.00 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-226.29 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-236.57 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-257.14 50 50)">•</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-277.71 50 50)">ל</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-288.00 50 50)">צ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-298.29 50 50)">פ</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-308.57 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-318.86 50 50)">י</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-329.14 50 50)">ה</text>
                    <text x="50" y="8" textAnchor="middle" transform="rotate(-349.71 50 50)">•</text>
                  </g>
                </svg>
                <span className="core">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 4l14 8-14 8z" />
                  </svg>
                </span>
              </span>
              <span className="who">
                שם הממליץ/ה
                <small>המלצה בווידאו</small>
              </span>
            </button>
          </div>
        </div>
      </section>
      <div className="seam s1" aria-hidden="true">
        <span className="stamp2">
          <svg className="stamp" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="cu2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F0BE93" />
                <stop offset=".55" stopColor="#D2693C" />
                <stop offset="1" stopColor="#9E3B2A" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="49" fill="#FAF5EF" />
            <circle cx="50" cy="50" r="47.6" fill="none" stroke="url(#cu2)" strokeWidth="1.4" />
            <circle cx="50" cy="50" r="31" fill="none" stroke="url(#cu2)" strokeWidth=".7" strokeDasharray="1.5 2.5" />
            <g className="ringchars" fontSize="10.5" fill="#6E2A35" dominantBaseline="middle">
              <text x="50" y="14" textAnchor="middle" transform="rotate(0.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-8.00 50 50)">ח</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-16.00 50 50)">ק</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-24.00 50 50)">ו</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-32.00 50 50)">ר</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-48.00 50 50)">•</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-64.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-72.00 50 50)">ג</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-80.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-88.00 50 50)">ו</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-96.00 50 50)">ת</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-112.00 50 50)">•</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-128.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-136.00 50 50)">ד</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-144.00 50 50)">ע</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-152.00 50 50)">ת</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-168.00 50 50)">•</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-184.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-192.00 50 50)">ח</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-200.00 50 50)">ק</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-208.00 50 50)">ו</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-216.00 50 50)">ר</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-232.00 50 50)">•</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-248.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-256.00 50 50)">ג</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-264.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-272.00 50 50)">ו</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-280.00 50 50)">ת</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-296.00 50 50)">•</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-312.00 50 50)">ל</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-320.00 50 50)">ד</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-328.00 50 50)">ע</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-336.00 50 50)">ת</text>
              <text x="50" y="14" textAnchor="middle" transform="rotate(-352.00 50 50)">•</text>
            </g>
          </svg>
          <img className="pop" src="/assets/img/logo-art.webp" alt="" />
        </span>
      </div>
      <section className="sexi">
        <div className="wrap">
          <p className="kicker rv">חשק לחקור. לגלות. לדעת.</p>
          <h2 className="giant rv d1" style={{ "--img": "url(/assets/img/sexi.webp)" }}>
            <span>סקסיפדיה</span>
          </h2>
          <p className="lead rv d2">
            תוכן מעשיר ומעצים בנושאים שהכי מסקרן לדבר עליהם, עם המון כלים, ידע ותובנות לחיים הרבה יותר מספקים.
          </p>
          <Link className="btn rv d3" href="/articles">
            <span className="lbl" data-t="לסקסיפדיה"><span>לסקסיפדיה</span></span>
            <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20 12H4m6-6-6 6 6 6" />
            </svg>
          </Link>
        </div>
      </section>
      <div className="seam s2" aria-hidden="true">
        <span className="smark">
          <svg className="ringtxt-s" viewBox="0 0 160 160" aria-hidden="true">
            <g className="ringchars" fontSize="10.6" fill="#6E2A35" dominantBaseline="middle">
              <text x="80" y="12" textAnchor="middle" transform="rotate(0.00 80 80)">ט</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-8.37 80 80)">ל</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-25.12 80 80)">ר</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-33.49 80 80)">ו</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-41.86 80 80)">מ</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-50.23 80 80)">ן</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-66.98 80 80)">•</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-83.72 80 80)">מ</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-92.09 80 80)">נ</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-100.47 80 80)">ט</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-108.84 80 80)">ו</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-117.21 80 80)">ר</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-125.58 80 80)">י</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-133.95 80 80)">ת</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-150.70 80 80)">ל</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-159.07 80 80)">י</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-167.44 80 80)">ח</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-175.81 80 80)">ס</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-184.19 80 80)">י</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-192.56 80 80)">ם</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-209.30 80 80)">ו</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-217.67 80 80)">א</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-226.05 80 80)">י</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-234.42 80 80)">נ</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-242.79 80 80)">ט</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-251.16 80 80)">י</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-259.53 80 80)">מ</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-267.91 80 80)">י</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-276.28 80 80)">ו</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-284.65 80 80)">ת</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-301.40 80 80)">ב</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-309.77 80 80)">ר</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-318.14 80 80)">י</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-326.51 80 80)">א</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-334.88 80 80)">ה</text>
              <text x="80" y="12" textAnchor="middle" transform="rotate(-351.63 80 80)">•</text>
            </g>
          </svg>
          <span className="disc">
            <img className="pop" src="/assets/img/logo-art.webp" alt="" />
          </span>
        </span>
      </div>
      <section className="quote">
        <img data-fx="0.364" data-fy="0.35" className="qbg" src="/assets/img/quote-bed.webp" alt="" loading="lazy" data-par="-.08" />
        <div className="wrap rv">
          <blockquote>
            {"\"ארוטיקה היא מה שהופך את החיים "}
            <strong>לראויים לחיות</strong>
            &quot;
          </blockquote>
          <cite>– אסתר פרל</cite>
        </div>
      </section>
      <div className="modal" role="dialog" aria-modal="true" aria-label="המלצה בווידאו">
        <div className="box">
          <button className="x" aria-label="סגירה">×</button>
          <div className="slot"></div>
        </div>
      </div>
    </main>
  )
}
