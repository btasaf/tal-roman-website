'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

// Tal 26.12 – store-style filter: a small "סינון" button opens a panel of checkboxes.
// Within a group any ticked option matches; across groups all must match.
export type AcademyCourse = { href: string; tags: string[]; img: string; fx: string; fy: string; title: string; text: string }

const GROUPS = [
  { title: 'למי מתאים?', options: [['women', 'נשים'], ['men', 'גברים'], ['couples', 'זוגות']] },
  { title: 'אופן הלמידה', options: [['digital', 'דיגיטלי'], ['physical', 'פרונטלי']] },
  { title: 'מסגרת', options: [['personal', 'אישי'], ['group', 'קבוצתי']] },
] as const

const LABEL: Record<string, string> = Object.fromEntries(GROUPS.flatMap((g) => g.options.map(([id, l]) => [id, l])))

export default function AcademyCourses({ courses }: { courses: AcademyCourse[] }) {
  const [picked, setPicked] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const matches = (c: AcademyCourse) =>
    GROUPS.every((g) => {
      const want = g.options.map(([id]) => id).filter((id) => picked.includes(id))
      return want.length === 0 || want.some((id) => c.tags.includes(id))
    })
  const shown = courses.filter(matches).length

  return (
    <div className="wrap acad-wrap">
      <div className="acad-filter" ref={box}>
        <button type="button" className="acad-fbtn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></svg>
          סינון{picked.length > 0 && <span className="cnt">{` (${picked.length})`}</span>}
        </button>
        {open && (
          <div className="acad-panel" role="dialog" aria-label="סינון קורסים">
            <p className="acad-ptitle">סינון קורסים</p>
            {GROUPS.map((g) => (
              <fieldset key={g.title}>
                <legend>{g.title}</legend>
                {g.options.map(([id, label]) => (
                  <label key={id}>
                    <input type="checkbox" checked={picked.includes(id)} onChange={() => toggle(id)} />
                    <span className="box" aria-hidden="true" />
                    {label}
                  </label>
                ))}
              </fieldset>
            ))}
            <button type="button" className="acad-clear" onClick={() => setPicked([])}>ניקוי סינון</button>
          </div>
        )}
      </div>

      <div className="acad-grid">
        {courses.map((c, i) => (
          <Link key={c.href} hidden={!matches(c)} className={`ccard rv ${i % 2 ? 'd2' : 'd1'}`} href={c.href}>
            <div className="img reveal-img">
              <img data-fx={c.fx} data-fy={c.fy} src={c.img} alt="" loading="lazy" />
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="body">
              <div>
                <ul className="acad-tags">{c.tags.map((t) => <li key={t}>{LABEL[t]}</li>)}</ul>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
              <span className="go">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6"><path d="M20 12H4m6-6-6 6 6 6" /></svg>
              </span>
            </div>
          </Link>
        ))}
        {shown === 0 && (
          <p className="acad-empty">
            {picked.includes('group') ? 'סדנאות קבוצתיות – בקרוב' : 'לא מצאנו קורס שמתאים לכל הבחירות – נסו להוריד אחת מהן'}
          </p>
        )}
      </div>
    </div>
  )
}
