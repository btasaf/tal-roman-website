'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import quizContent from '@/lib/quiz-content.json'
import Arrow, { Lbl } from '@/components/site/Arrow'
import '@/styles/pages/quiz.css'

type Step = 1 | 2 | 3 | 4
type Mode = 'explore' | 'repair'
type Path = 'woman_self' | 'woman_partner' | 'man_self' | 'man_partner' | 'couple'

// Build tags for each path and mode combination
const getTags = (path: Path, mode: Mode): string[] => {
  const tags: string[] = ['קיבל מתנה']

  // Add gender/type tag
  if (path === 'woman_self' || path === 'woman_partner') {
    tags.push('אישה')
  } else if (path === 'man_self' || path === 'man_partner') {
    tags.push('גבר')
  } else if (path === 'couple') {
    tags.push('זוג')
  }

  // Add "alone" tag for self paths
  if (path === 'woman_self' || path === 'man_self') {
    tags.push('לבד')
  }

  // Add mode tag
  if (mode === 'explore') {
    tags.push('העמקה')
  } else {
    tags.push('שיקום')
  }

  // Add specific audience tag
  const specificTags: Record<string, string> = {
    'woman_self_explore': 'מייל מתנה- אישה לעצמה העמקה',
    'woman_self_repair': 'מייל מתנה- אישה לעצמה שיקום',
    'woman_partner_explore': 'מייל מתנה- אישה בזוגיות העמקה',
    'woman_partner_repair': 'מייל מתנה- אישה בזוגיות שיקום',
    'man_self_explore': 'מייל מתנה- גבר לעצמו העמקה',
    'man_self_repair': 'מייל מתנה- גבר לעצמו שיקום',
    'man_partner_explore': 'מייל מתנה- גבר בזוגיות העמקה',
    'man_partner_repair': 'מייל מתנה- גבר בזוגיות שיקום',
    'couple_explore': 'מייל מתנה- זוג העמקה',
    'couple_repair': 'מייל מתנה- זוג שיקום',
  }

  const key = `${path}_${mode}`
  if (specificTags[key]) {
    tags.push(specificTags[key])
  }

  return tags
}

export default function QuizPage() {
  const router = useRouter()
  const visitorIdRef = useRef<string | null>(null)

  const [step, setStep] = useState<Step>(1)
  const [q1, setQ1] = useState<string | null>(null)
  const [q2, setQ2] = useState<string | null>(null)
  const [q3, setQ3] = useState<string | null>(null)
  const [viaLgbtqWindow, setViaLgbtqWindow] = useState(false)
  const [showLgbtqModal, setShowLgbtqModal] = useState(false)
  const [hideLgbtqOption, setHideLgbtqOption] = useState(false)
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Get or create visitor ID (same as GiftForm)
  useEffect(() => {
    const KEY = 'crm_visitor_id'
    let id = localStorage.getItem(KEY)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(KEY, id)
    }
    visitorIdRef.current = id
  }, [])

  const questions = quizContent.quiz.questions

  // Calculate results
  const getResults = (): { path: Path; mode: Mode } | null => {
    if (!q1 || !q2 || !q3) return null
    const mode: Mode = q2 === 'good' ? 'explore' : 'repair'
    const path: Path = q3 === 'couple' ? 'couple' : `${q3}_${q1}` as Path
    return { path, mode }
  }

  const handleQ1Answer = (value: string) => {
    setQ1(value)
    setStep(2)
  }

  const handleQ2Answer = (value: string) => {
    setQ2(value)
    setStep(3)
  }

  const handleQ3Answer = (value: string) => {
    if (value === 'other') {
      setShowLgbtqModal(true)
      return
    }
    setQ3(value)
    setStep(4)
  }

  const handleBack = () => {
    if (step === 2) setStep(1)
    else if (step === 3) setStep(2)
    else if (step === 4) setStep(3)
  }

  const handleLgbtqChoice = (action: string) => {
    setShowLgbtqModal(false)
    if (action === 'goToGuidanceAndWorkshops') {
      router.push('/personal-coaching')
    } else {
      setHideLgbtqOption(true)
    }
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@') || !consent) return

    setIsSubmitting(true)
    const results = getResults()

    if (results) {
      let uniqueLink: string | undefined
      try {
        const tags = getTags(results.path, results.mode)
        const res = await fetch('/api/crm/save-customer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mail: email,
            tags,
            // Which course the CRM should enrol this person in — it answers with their personal link.
            enrollToSchool: quizContent.paths[results.path].gift[results.mode].enrollToSchool || null,
            notifyTal: true,
            visitorId: visitorIdRef.current ?? null,
          }),
        })
        uniqueLink = (await res.json())?.uniqueLink
      } catch (e) {
        console.error(e)
      }
      // The CRM hands back the personal course link — send the viewer straight there.
      // Only when it doesn't, fall back to the gift page on the site.
      if (uniqueLink) {
        window.location.href = uniqueLink
        return
      }
      router.push(`/gift/${results.path}/${results.mode}`)
    }
    setIsSubmitting(false)
  }

  const results = getResults()

  // Get filtered options for Q3
  const q3Options = questions[2].options.filter(
    opt => !(hideLgbtqOption && opt.value === 'other')
  )

  // Shared answer list for the three questions
  const renderOptions = (options: { value: string; label: string }[], onPick: (v: string) => void) => (
    <ul className="qz-opts">
      {options.map(option => (
        <li key={option.value}>
          <button type="button" className="qz-opt" onClick={() => onPick(option.value)}>
            <span className="dot" aria-hidden="true"><img src="/assets/img/heart.svg" alt="" /></span>
            <span className="t">{option.label}</span>
            <svg className="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20 12H4m6-6-6 6 6 6" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  )

  return (
    <main id="main" className="qz">
      <div className="wrap">
        <div className="qz-card">
          <div className="qz-body">
            {/* Intro text */}
            <p className="qz-intro">{quizContent.quiz.intro}</p>

            {/* Progress */}
            <div className="qz-prog">
              <span className="bars" aria-hidden="true">
                {[1, 2, 3].map(i => (
                  <i key={i} className={i <= step ? 'on' : ''} />
                ))}
              </span>
              {step <= 3 && (
                <span className="lbl-n">
                  {quizContent.quiz.progressLabel
                    .replace('{current}', String(step))
                    .replace('{total}', '3')}
                </span>
              )}
            </div>

            {/* Back button */}
            {step > 1 && step <= 4 && (
              <button type="button" onClick={handleBack} className="qz-back">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M4 12h16m-6-6 6 6-6 6" />
                </svg>
                {quizContent.quiz.backLabel}
              </button>
            )}

            {/* Question 1 */}
            {step === 1 && (
              <div className="qz-step" key="s1">
                <h1>{questions[0].title}</h1>
                {renderOptions(questions[0].options, handleQ1Answer)}
              </div>
            )}

            {/* Question 2 */}
            {step === 2 && (
              <div className="qz-step" key="s2">
                <h1>{questions[1].title}</h1>
                {renderOptions(questions[1].options, handleQ2Answer)}
              </div>
            )}

            {/* Question 3 */}
            {step === 3 && (
              <div className="qz-step" key="s3">
                <h1>{questions[2].title}</h1>
                {renderOptions(q3Options, handleQ3Answer)}
              </div>
            )}

            {/* Email screen (step 4) */}
            {step === 4 && results && (
              <div className="qz-step qz-reveal" key="s4">
                <h1 className="first">{quizContent.revealScreen.line1}</h1>

                <p className="pick">
                  {(results.path === 'couple'
                    ? quizContent.revealScreen.line2_couple
                    : results.path === 'man_partner'
                      ? quizContent.revealScreen.line2_man_partner
                      : quizContent.revealScreen.line2
                  ).replace(
                    '{personalWindow}',
                    quizContent.paths[results.path].personalWindow[results.mode]
                  )}
                </p>

                <div className="qz-why">
                  <h2>
                    {(results.path === 'couple'
                      ? quizContent.revealScreen.whyHeading_couple
                      : quizContent.revealScreen.whyHeading
                    ).replace(
                      '{giftTitle}',
                      quizContent.paths[results.path].giftReason[results.mode].giftTitle
                    )}
                  </h2>
                  <p>{quizContent.paths[results.path].giftReason[results.mode].why}</p>
                  <p className="listen">{quizContent.revealScreen.listenLine}</p>
                </div>

                <div className="qz-mail">
                  <h2>{quizContent.revealScreen.emailPrompt}</h2>

                  <form onSubmit={handleEmailSubmit} className="qz-form">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={quizContent.revealScreen.emailPlaceholder}
                      aria-label={quizContent.revealScreen.emailPlaceholder}
                      autoComplete="email"
                      dir="ltr"
                    />

                    <label className="qz-consent">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                      />
                      <span>{quizContent.revealScreen.consentCheckbox}</span>
                    </label>

                    <button type="submit" className="btn red" disabled={isSubmitting || !consent}>
                      <Lbl>{isSubmitting ? 'שולח...' : quizContent.revealScreen.submitButton}</Lbl>
                      <Arrow />
                    </button>

                    <p className="qz-keep">{quizContent.revealScreen.keepInTouch}</p>
                  </form>
                </div>
              </div>
            )}
          </div>

          <div className="qz-cut" aria-hidden="true">
            <img src="/assets/img/soft-laugh2.webp" alt="" />
          </div>
        </div>
      </div>

      {/* LGBTQ Modal */}
      {showLgbtqModal && (
        <div className="qz-modal" onClick={() => setShowLgbtqModal(false)}>
          <div className="box" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <img className="heart" src="/assets/img/heart.svg" alt="" aria-hidden="true" />
            {quizContent.lgbtqModal.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <div className="acts">
              {quizContent.lgbtqModal.buttons.map((button, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleLgbtqChoice(button.action)}
                  className={i === 0 ? 'btn red' : 'btn ghost'}
                >
                  <Lbl>{button.label}</Lbl>
                  {i === 0 && <Arrow />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
