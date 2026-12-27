'use client'
import { useEffect, useRef, useState } from 'react'

// Tal 27.12: her punchline written along the bordeaux band's curve (desktop), a gold underline drawing in under it.
// The curve is the band's own gold line (viewBox 1440x120 stretched to the band width, 110px tall), lifted.
const H = 110, TOP = 90, LIFT = 34, ULIFT = 22
export default function WwArcLine({ text, anchor }: { text: string; anchor: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const path = useRef<SVGPathElement>(null)
  const txt = useRef<SVGTextElement>(null)
  const [w, setW] = useState(0)
  const [pos, setPos] = useState({ off: 50, a: 0, len: 0, L: 0 })
  const [shown, setShown] = useState(false)
  const [fonts, setFonts] = useState(0)
  useEffect(() => {
    const bump = () => setFonts((f) => f + 1)
    document.fonts?.load('48px Hand').then(bump)
    document.fonts?.addEventListener('loadingdone', bump)
    const t = setTimeout(bump, 1200)
    return () => { document.fonts?.removeEventListener('loadingdone', bump); clearTimeout(t) }
  }, [])
  useEffect(() => {
    const el = svg.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 0.6 })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])
  const k = w / 1440
  const curve = (lift: number) => {
    const y = (v: number) => TOP + (v * H) / 120 - lift
    return `M${-10 * k} ${y(72)}C${360 * k} ${y(12)} ${1080 * k} ${y(12)} ${1450 * k} ${y(72)}`
  }
  const d = w ? curve(LIFT) : '', du = w ? curve(ULIFT) : ''
  useEffect(() => {
    const p = path.current, a = document.querySelector(anchor), s = svg.current, t = txt.current
    if (!p || !a || !s || !w) return
    const r = a.getBoundingClientRect(), sr = s.getBoundingClientRect()
    const cx = r.left + r.width * 0.36 - sr.left, L = p.getTotalLength()
    let lo = 0, hi = L
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (p.getPointAtLength(m).x < cx) lo = m; else hi = m }
    setPos((s) => ({ ...s, off: (lo / L) * 100, L }))
  }, [w, d, anchor, fonts])
  // the underline spans exactly the written words: measure them where they landed
  const under = useRef<SVGPathElement>(null)
  useEffect(() => {
    const t = txt.current, u = under.current
    if (!t || !u || !w) return
    const b = t.getBBox(), L = u.getTotalLength()
    const at = (x: number) => { let lo = 0, hi = L; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (u.getPointAtLength(m).x < x) lo = m; else hi = m } return lo }
    const a = at(b.x - 6), z = at(b.x + b.width + 6)
    if (Math.abs(a - pos.a) > 1 || Math.abs(z - a - pos.len) > 1) setPos((s) => ({ ...s, a, len: z - a }))
  }, [w, pos.off, pos.a, pos.len, fonts])
  const dash = shown ? `0 ${pos.a} ${pos.len} ${pos.L * 2}` : `0 ${pos.a + pos.len} 0 ${pos.L * 2}`
  return (
    <svg ref={svg} className="q5-arc" viewBox={`0 0 ${w || 1} ${TOP + H}`} aria-hidden="true">
      <defs>
        <linearGradient id="q5ArcInk" x1="0" x2="1">
          <stop offset="0" stopColor="#7A1E2C" /><stop offset=".45" stopColor="#A3313D" /><stop offset=".6" stopColor="#D2766A" /><stop offset=".75" stopColor="#A3313D" /><stop offset="1" stopColor="#7A1E2C" />
        </linearGradient>
      </defs>
      <path ref={path} id="q5ArcPath" d={d} fill="none" />
      {w > 0 && <path ref={under} className="q5-arc-line" d={du} style={{ strokeDasharray: dash, opacity: pos.len ? 1 : 0 }} />}
      {w > 0 && <text ref={txt}><textPath href="#q5ArcPath" startOffset={`${pos.off.toFixed(2)}%`} textAnchor="middle">{text}</textPath></text>}
    </svg>
  )
}
