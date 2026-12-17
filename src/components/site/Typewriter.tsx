'use client'

import { useEffect, useRef } from 'react'

// "כל הדברים הטובים באמת." – typed in, letter by letter (.kicker.typing / .typed in site.css)
export default function Typewriter({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const k = ref.current
    if (!k) return
    const chs = [...k.querySelectorAll('.ch')]
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      chs.forEach(c => c.classList.add('on'))
      return
    }
    k.classList.add('typing')
    let i = 0
    let t: ReturnType<typeof setTimeout>
    const step = () => {
      if (i < chs.length) {
        chs[i++].classList.add('on')
        t = setTimeout(step, 75 + Math.random() * 60)
      } else k.classList.replace('typing', 'typed')
    }
    t = setTimeout(step, 700)
    return () => clearTimeout(t)
  }, [])
  return (
    <p ref={ref} className={`kicker ${className}`.trim()} aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} className="ch" aria-hidden="true">
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </p>
  )
}
