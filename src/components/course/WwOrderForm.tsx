'use client'

// Tal 27.12: the discreet order box (wording from her massage landing page, word for word).
// Preview only – it doesn't send anything yet; it gets connected to the real payment page when the page goes live.
export default function WwOrderForm() {
  return (
    <form className="q13-form" onSubmit={(e) => e.preventDefault()}>
      <h3>כדי לקבל גישה דיסקרטית לחלוטין</h3>
      <p className="q13-form-tx">הכנס את המייל והטלפון בטופס למטה, לחץ על הכפתור, מלא פרטים, אשר תשלום – ותוך 17 שניות כל התכנים והבונוסים יחכו אצלך במייל.</p>
      <input type="email" name="email" placeholder="לאיזה מייל לשלוח את התכנים?" required autoComplete="email" dir="rtl" />
      <input type="tel" name="phone" placeholder="טלפון, למשל 0501234567" required autoComplete="tel" dir="rtl" />
      <label className="q13-consent"><input type="checkbox" name="marketing" /><span>אני רוצה לקבל מטל טיפים ותכנים על אינטימיות וזוגיות</span></label>
      <button type="submit" className="btn copper">אני רוצה את התכנים עכשיו!</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="q13-pay" src="/assets/img/ww-pay-logos2.webp" width={298} height={44} alt="ויזה, מאסטרקארד, ישראכרט, אמריקן אקספרס, כאל, דיינרס" />
      <p className="q13-priv">אני מתחייבת שלא להעביר אף מידע לצד שלישי, וכל רכישה בדף זה תתבצע בצורה דיסקרטית לחלוטין.</p>
      <p className="q13-agree">בלחיצה על הכפתור אני מאשר/ת את <a href="/terms">תנאי השימוש</a> ואת <a href="/privacy">מדיניות הפרטיות</a></p>
    </form>
  )
}
