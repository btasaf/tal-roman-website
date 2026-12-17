'use client'

import { useState } from 'react'
import { useCrmTracking } from '@/hooks/useCrmTracking'
import Arrow, { Lbl } from './Arrow'

// The contact form on the bordeaux panel: underline fields with floating labels (.kform .fl).
// Sends to the CRM exactly like the previous ContactForm (tag/status from Sanity site settings).
export default function ContactPanelForm({ tag, status }: { tag?: string; status?: string }) {
  const { saveCustomer } = useCrmTracking()
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    const s = (k: string) => d.get(k)?.toString().trim() || undefined
    setBusy(true)
    try {
      const res = await saveCustomer({
        name: s('name'),
        mail: s('email'),
        phone: s('tel'),
        freeText: s('message'),
        tag: tag || undefined,
        status: status || undefined,
        emailConsent: d.get('emailConsent') === 'on',
        notifyTal: true,
      })
      if (res?.success === false) throw new Error(res.message)
      setMsg('תודה! ההודעה התקבלה ואחזור אלייך בהקדם.')
      f.reset()
    } catch {
      setMsg('משהו השתבש. אפשר לנסות שוב או לכתוב לי ישירות בוואטסאפ.')
    } finally {
      setBusy(false)
      f.classList.remove('sent')
      void f.offsetWidth
      f.classList.add('sent')
    }
  }

  return (
    <form className="form kform rv d2" onSubmit={submit}>
      <label className="fl">
        <input name="name" autoComplete="name" placeholder=" " required />
        <span>שם מלא</span>
        <i></i>
      </label>
      <label className="fl">
        <input name="tel" type="tel" autoComplete="tel" inputMode="tel" placeholder=" " dir="ltr" />
        <span>טלפון</span>
        <i></i>
      </label>
      <label className="fl full">
        <input name="email" type="email" autoComplete="email" placeholder=" " required dir="ltr" />
        <span>אימייל</span>
        <i></i>
      </label>
      <label className="fl full">
        <textarea name="message" placeholder=" "></textarea>
        <span>הודעה</span>
        <i></i>
      </label>
      <label className="full consent">
        <input type="checkbox" name="emailConsent" />
        <span>אשמח לקבל עדכונים, תכנים וטיפים במייל</span>
      </label>
      <div className="full">
        <button className="btn copper" type="submit" disabled={busy}>
          <Lbl>שליחה</Lbl>
          <Arrow />
        </button>
      </div>
      <p className="msg" role="status">{msg}</p>
    </form>
  )
}
