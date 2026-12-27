'use client'

// Tal 27.12: the discreet order box (wording from her massage landing page, word for word).
// Preview only – it doesn't send anything yet; it gets connected to the real payment page when the page goes live.
// who: m = a man (default), f = a woman, pl = a couple – same words, right grammar. bonus: the WhatsApp group is part of it.
const TX = {
  m: { lead: 'הכנס את המייל והטלפון בטופס למטה, לחץ על הכפתור, מלא פרטים, אשר תשלום – ותוך 17 שניות כל התכנים והבונוס יחכו אצלך במייל.', btn: 'אני רוצה את התכנים עכשיו!' },
  f: { lead: 'הכניסי את המייל והטלפון בטופס למטה, לחצי על הכפתור, מלאי פרטים, אשרי תשלום – ותוך 17 שניות כל התכנים יחכו אצלך במייל.', btn: 'אני רוצה את התכנים עכשיו!' },
  pl: { lead: 'הכניסו את המייל והטלפון בטופס למטה, לחצו על הכפתור, מלאו פרטים, אשרו תשלום – ותוך 17 שניות כל התכנים יחכו אצלכם במייל.', btn: 'אנחנו רוצים את התכנים עכשיו!' },
}
export default function WwOrderForm({ who = 'm' }: { who?: 'm' | 'f' | 'pl' }) {
  const t = TX[who]
  return (
    <form className="q13-form" onSubmit={(e) => e.preventDefault()}>
      <h3>כדי לקבל גישה דיסקרטית לחלוטין</h3>
      <p className="q13-form-tx">{t.lead}</p>
      <input type="email" name="email" placeholder="לאיזה מייל לשלוח את התכנים?" required autoComplete="email" dir="rtl" />
      <input type="tel" name="phone" placeholder="טלפון, למשל 0501234567" required autoComplete="tel" dir="rtl" />
      <label className="q13-consent"><input type="checkbox" name="marketing" /><span>אני רוצה לקבל מטל טיפים ותכנים על אינטימיות וזוגיות</span></label>
      <button type="submit" className="btn copper">{t.btn}</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="q13-pay" src="/assets/img/ww-pay-logos2.webp" width={298} height={44} alt="ויזה, מאסטרקארד, ישראכרט, אמריקן אקספרס, כאל, דיינרס" />
      <p className="q13-priv">אני מתחייבת שלא להעביר אף מידע לצד שלישי, וכל רכישה בדף זה תתבצע בצורה דיסקרטית לחלוטין.</p>
      <p className="q13-agree">בלחיצה על הכפתור אני מאשר/ת את <a href="/terms">תנאי השימוש</a> ואת <a href="/privacy">מדיניות הפרטיות</a></p>
    </form>
  )
}
