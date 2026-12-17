'use client'

import { useState, useEffect, useRef } from 'react'
import { useCrmTracking } from '@/hooks/useCrmTracking'
import Arrow, { Lbl } from '@/components/site/Arrow'

interface GiftFormProps {
  tag?: string
  status?: string
  enrollToSchool?: string
  slug?: string
}

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function GiftForm({ tag, status, enrollToSchool, slug }: GiftFormProps) {
  const [state, setState] = useState<FormState>('idle')
  const [giftLink, setGiftLink] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const visitorIdRef = useRef<string | null>(null)
  const { track } = useCrmTracking()

  useEffect(() => {
    const KEY = 'crm_visitor_id'
    let id = localStorage.getItem(KEY)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(KEY, id)
    }
    visitorIdRef.current = id
  }, [])

  function validate(data: FormData) {
    const errs: Record<string, string> = {}
    if (!data.get('name')?.toString().trim()) errs.name = 'נא להזין שם מלא'
    const email = data.get('email')?.toString().trim()
    if (!email) {
      errs.email = 'נא להזין כתובת מייל'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'כתובת מייל לא תקינה'
    }
    return errs
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const errs = validate(data)

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setState('submitting')
    setErrors({})
    try {
      // Build the body object explicitly so every key is present,
      // even when the value is null — JSON.stringify drops `undefined` but keeps `null`.
      const body: Record<string, unknown> = {
        name:           data.get('name')?.toString().trim() ?? null,
        mail:           data.get('email')?.toString().trim() ?? null,
        tag:            tag?.trim()            || null,
        status:         status?.trim()         || null,
        enrollToSchool: enrollToSchool?.trim() || null,
        notifyTal:      true,
        visitorId:      visitorIdRef.current ?? null,
      }

      const res = await fetch('/api/crm/save-customer', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      })

      const result = await res.json()

      // Don't window.open here — browsers block programmatic popups after
      // async work, which silently lost leads. Show an explicit button
      // instead (user-initiated clicks are never blocked) + email fallback.
      if (result?.uniqueLink) setGiftLink(result.uniqueLink)
      if (slug) track(`got-gift/${slug}`)
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="lead-ok gft-ok" role="status">
        <span className="hand">ההדרכה מוכנה בשבילך!</span>
        {giftLink ? (
          <>
            <a
              className="btn red"
              href={giftLink}
              onClick={() => { if (slug) track(`watch-gift/${slug}`) }}
            >
              <Lbl>לצפייה בהדרכה עכשיו</Lbl>
              <Arrow />
            </a>
            <p>פרטי הגישה נשלחים אליך למייל באופן אוטומטי, כדי שתוכל לחזור ולצפות מתי שנוח לך.</p>
          </>
        ) : (
          <p>הפרטים נקלטו בהצלחה! פרטי הגישה להדרכה יישלחו אליך למייל.</p>
        )}
      </div>
    )
  }

  return (
    <form className="lead-form gft-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="gift-name" className="full">
        <span>
          שם מלא <b aria-hidden="true">*</b>
        </span>
        <input
          id="gift-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="הכניסו את שמכם"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'gift-name-err' : undefined}
        />
        {errors.name && <span id="gift-name-err" className="err">{errors.name}</span>}
      </label>

      <label htmlFor="gift-email" className="full">
        <span>
          כתובת מייל <b aria-hidden="true">*</b>
        </span>
        <input
          id="gift-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="your@email.com"
          dir="ltr"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'gift-email-err' : undefined}
        />
        {errors.email && <span id="gift-email-err" className="err">{errors.email}</span>}
      </label>

      <div className="send full">
        {state === 'error' && (
          <p className="fail" role="alert">משהו השתבש. נסו שוב.</p>
        )}
        <button className="btn red" type="submit" disabled={state === 'submitting'}>
          <Lbl>{state === 'submitting' ? 'שולח...' : 'שליחה'}</Lbl>
          <Arrow />
        </button>
      </div>
    </form>
  )
}
