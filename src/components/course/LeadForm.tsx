'use client'

import { useId, useState } from 'react'
import { useCrmTracking } from '@/hooks/useCrmTracking'
import Arrow, { Lbl } from '@/components/site/Arrow'

interface Props {
  tag?: string
  status?: string
}

type FormState = 'idle' | 'submitting' | 'success' | 'error'

// Same CRM submission as the old ContactForm (saveCustomer with tag/status), in the new form style.
export default function LeadForm({ tag, status }: Props) {
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { saveCustomer } = useCrmTracking()
  const id = useId()

  function validate(data: FormData) {
    const errs: Record<string, string> = {}
    if (!data.get('name')?.toString().trim()) errs.name = 'נא להזין שם מלא'
    const email = data.get('email')?.toString().trim()
    if (!email) errs.email = 'נא להזין כתובת מייל'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'כתובת מייל לא תקינה'
    return errs
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const errs = validate(data)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      ;(form.querySelector('[aria-invalid=true]') as HTMLElement | null)?.focus()
      return
    }

    setState('submitting')
    setErrors({})
    try {
      await saveCustomer({
        name: data.get('name')?.toString().trim(),
        mail: data.get('email')?.toString().trim(),
        phone: data.get('phone')?.toString().trim() || undefined,
        tag: tag || undefined,
        status: status || undefined,
        freeText: data.get('freeText')?.toString().trim() || undefined,
        emailConsent: data.get('emailConsent') === 'on',
        notifyTal: true,
      })
      setState('success')
      form.reset()
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="lead-ok" role="status">
        <span className="hand">תודה!</span>
        <p>קיבלתי את הפנייה שלך ואחזור אליך בהקדם.</p>
        <button type="button" onClick={() => setState('idle')}>
          שלח פנייה נוספת
        </button>
      </div>
    )
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor={`${id}-name`}>
        <span>
          שם מלא <b aria-hidden="true">*</b>
        </span>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id}-name-err` : undefined}
        />
        {errors.name && <span id={`${id}-name-err`} className="err">{errors.name}</span>}
      </label>

      <label htmlFor={`${id}-phone`}>
        <span>טלפון (אופציונלי)</span>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" dir="ltr" />
      </label>

      <label htmlFor={`${id}-email`} className="full">
        <span>
          כתובת מייל <b aria-hidden="true">*</b>
        </span>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          dir="ltr"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${id}-email-err` : undefined}
        />
        {errors.email && <span id={`${id}-email-err`} className="err">{errors.email}</span>}
      </label>

      <label htmlFor={`${id}-msg`} className="full">
        <span>הודעה (אופציונלי)</span>
        <textarea id={`${id}-msg`} name="freeText" placeholder="מה תרצו לשאול או לספר לי?" />
      </label>

      <label className="chk full">
        <input type="checkbox" name="emailConsent" />
        <span>אשמח לקבל עדכונים, תכנים וטיפים ממך במייל</span>
      </label>

      <div className="send full">
        {state === 'error' && (
          <p className="fail" role="alert">
            משהו השתבש. נסי שוב או כתבי ישירות בוואטסאפ.
          </p>
        )}
        <button className="btn red" type="submit" disabled={state === 'submitting'}>
          <Lbl>{state === 'submitting' ? 'שולח...' : 'שלח פנייה'}</Lbl>
          <Arrow />
        </button>
      </div>
    </form>
  )
}
