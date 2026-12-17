'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV_LEFT, NAV_RIGHT, GIFT_ANCHOR } from './nav'
import { Lbl } from './Arrow'

type LenisLike = { stop(): void; start(): void }

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  // ≤980 the nav is the full-screen menu: while closed it is invisible, so take it out of tab order
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    const mq = matchMedia('(max-width:980px)')
    const on = () => setMobile(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  // the menu lives on <body> (site.css: body.menu-open), and pauses smooth scrolling
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open])
  // close the menu whenever the route changes
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  const item = (l: { href: string; label: string }) => (
    <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined} onClick={() => setOpen(false)}>
      <span>{l.label}</span>
    </Link>
  )

  return (
    <header className={`hdr${scrolled ? ' scrolled' : ''}`}>
      <div className="bar">
        <nav className="nav" aria-label="ניווט ראשי" id="site-nav" inert={mobile && !open}>
          <div className="side side-r">{NAV_RIGHT.map(item)}</div>
          <div className="side side-l">{NAV_LEFT.map(item)}</div>
        </nav>
        <div className="shape" aria-hidden="true">
          <i></i>
          <svg className="neck" viewBox="0 0 400 190">
            <path d="M0 0H400V69H372C316 69 296 168 200 168S84 69 28 69H0Z" fill="#FAF5EF" />
          </svg>
          <i></i>
        </div>
        <Link className="logo" href="/" aria-label="טל רומן – לעמוד הבית">
          <span className="disc">
            <img className="pop" src="/assets/img/logo-art.webp" alt="" />
          </span>
          <span className="logo-cap">
            <b>טל רומן</b>
            <small>מנטורית ליחסים</small>
          </span>
        </Link>
        <a className="btn hdr-cta" href={pathname === '/' ? '#gift' : GIFT_ANCHOR}>
          <Lbl>למתנה מיוחדת ממני</Lbl>
        </a>
        <button className="burger" aria-label="תפריט" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(o => !o)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
