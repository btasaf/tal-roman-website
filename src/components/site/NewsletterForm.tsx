'use client'

import { useRef, useState } from 'react'
import { useCrmTracking } from '@/hooks/useCrmTracking'
import Arrow, { Lbl } from './Arrow'

// CRM tag for people who sign up from the footer
export const NEWSLETTER_TAG = 'הרשמה לניוזלטר - פוטר'

export default function NewsletterForm() {
  const { saveCustomer } = useCrmTracking()
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const ref = useRef<HTMLFormElement>(null)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    setBusy(true)
    try {
      const res = await saveCustomer({
        name: d.get('name')?.toString().trim(),
        mail: d.get('email')?.toString().trim(),
        tag: NEWSLETTER_TAG,
        emailConsent: true,
      })
      if (res?.success === false) throw new Error(res.message)
      setMsg('תודה! נרשמת בהצלחה')
      f.reset()
    } catch {
      setMsg('משהו השתבש, אפשר לנסות שוב בעוד רגע')
    } finally {
      setBusy(false)
      // replay the message animation (site.css: form.sent .ok)
      f.classList.remove('sent')
      void f.offsetWidth
      f.classList.add('sent')
    }
  }

  return (
    <form className="news" ref={ref} onSubmit={submit}>
      <label className="sr" htmlFor="nn">שם</label>
      <input id="nn" name="name" placeholder="שם" autoComplete="given-name" required />
      <label className="sr" htmlFor="ne">אימייל</label>
      <input id="ne" name="email" type="email" placeholder="אימייל" autoComplete="email" required />
      <button className="btn red" type="submit" disabled={busy}>
        <Lbl>הרשמה</Lbl>
        <Arrow />
      </button>
      <p className="ok" role="status">{msg}</p>
    </form>
  )
}
