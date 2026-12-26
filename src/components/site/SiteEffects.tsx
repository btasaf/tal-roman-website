'use client'

/*
 * The designer's main.js, ported. Runs once per page (re-inits on every route change) and
 * cleans up after itself. Things main.js did by rewriting the DOM – button labels, split
 * headlines, the SexAcademy typewriter – are rendered by React instead (Lbl, Split, Typewriter).
 *
 * Hooks into markup by class name, exactly like the preview:
 *   .rv .heart-line .gift .reveal-img → .in when scrolled into view
 *   [data-pool] → rotating hero photos      img[data-src] → loaded after window load
 *   .lab → course tabs + laptop             .vid + .modal → video testimonials
 *   [data-par] → soft parallax              .marquee → media carousel
 *   img[data-fx][data-fy] → face-aware crop .drop-hero → about opening
 *   .gift-stage → gift box scene            a[href^="#"] → smooth anchor scroll
 */

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

type Win = Window & { lenis?: Lenis }

export default function SiteEffects() {
  const pathname = usePathname()

  // smooth scrolling – one instance for the whole visit
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true })
    ;(window as Win).lenis = lenis
    let id = 0
    const raf = (t: number) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      delete (window as Win).lenis
    }
  }, [])

  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s as string) as T | null
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s as string)] as T[]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ac = new AbortController()
    const sig = { signal: ac.signal }
    const psig = { passive: true, signal: ac.signal }
    const cleanups: (() => void)[] = []
    const timeout = (fn: () => void, ms: number) => {
      const t = setTimeout(fn, ms)
      cleanups.push(() => clearTimeout(t))
    }
    const interval = (fn: () => void, ms: number) => {
      const t = setInterval(fn, ms)
      cleanups.push(() => clearInterval(t))
    }
    const observe = (io: IntersectionObserver) => cleanups.push(() => io.disconnect())
    const cl = (v: number) => Math.max(0, Math.min(1, v))
    const lenis = () => (window as Win).lenis
    lenis()?.resize()

    // run once the page (images included) has loaded – right away after a client-side navigation
    const onLoad = (fn: () => void) => {
      if (document.readyState === 'complete') timeout(fn, 0)
      else addEventListener('load', fn, { once: true, signal: ac.signal })
    }

    // reveal on scroll
    const io = new IntersectionObserver(
      es =>
        es.forEach(e => {
          if (!e.isIntersecting) return
          e.target.classList.add('in')
          io.unobserve(e.target)
        }),
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
    )
    observe(io)
    $$('.rv, .heart-line, .gift, .reveal-img').forEach(el => io.observe(el))

    // hero frames – each frame rotates through its own photo pool, staggered
    onLoad(() =>
      timeout(
        () =>
          $$<HTMLImageElement>('img[data-src]').forEach(i => {
            i.src = i.dataset.src!
            i.removeAttribute('data-src')
          }),
        300,
      ),
    )
    $$('[data-pool]').forEach((fr, n) => {
      const imgs = $$<HTMLImageElement>(':scope > img', fr)
      if (imgs.length < 2 || still) return
      let i = 0
      timeout(
        () =>
          interval(() => {
            const nx = (i + 1) % imgs.length
            if (imgs[nx].dataset.src || !imgs[nx].complete) return
            imgs.forEach(im => im.classList.remove('prev'))
            imgs[i].classList.replace('on', 'prev')
            i = nx
            imgs[i].classList.add('on')
          }, 6000),
        n * 1700,
      )
    })

    // gift box opens when the gift section enters
    const gift = $('.gift')
    if (gift) {
      const o = new IntersectionObserver(
        ([e], o) => {
          if (e.isIntersecting) {
            timeout(() => gift.classList.add('open'), 500)
            o.disconnect()
          }
        },
        { threshold: 0.4 },
      )
      o.observe(gift)
      observe(o)
    }

    // courses lab – tabs drive the laptop screen, auto-advance
    const lab = $('.lab')
    if (lab) {
      const tabs = $$('.tab', lab),
        slides = $$('.slide', lab)
      let cur = 0,
        timer: ReturnType<typeof setInterval> | undefined
      const show = (i: number) => {
        cur = i
        tabs.forEach((t, k) => {
          t.classList.toggle('on', k === i)
          t.setAttribute('aria-selected', String(k === i))
        })
        slides.forEach((s, k) => s.classList.toggle('on', k === i))
        const bar = $('.bar i', tabs[i])
        if (bar) {
          bar.style.animation = 'none'
          void bar.offsetWidth
          bar.style.animation = ''
        }
      }
      const loop = () => {
        clearInterval(timer)
        if (!still) timer = setInterval(() => show((cur + 1) % tabs.length), 6000)
      }
      cleanups.push(() => clearInterval(timer))
      tabs.forEach((t, i) => {
        t.addEventListener('click', e => {
          if (cur !== i) {
            e.preventDefault()
            show(i)
            clearInterval(timer)
          }
        }, sig)
        t.addEventListener('mouseenter', () => {
          show(i)
          lab.classList.add('paused')
          clearInterval(timer)
        }, sig)
        t.addEventListener('focus', () => show(i), sig)
      })
      lab.addEventListener('mouseleave', () => {
        lab.classList.remove('paused')
        loop()
      }, sig)
      if (tabs.length) {
        show(0)
        loop()
      }
    }

    // video testimonials – modal
    const modal = $('.modal')
    const closeModal = () => {
      if (!modal) return
      modal.classList.remove('open')
      const slot = $('.slot', modal)
      if (slot) slot.innerHTML = ''
    }
    // Tal 20.12 – testimonials play right inside the phone frame, like watching on a real phone
    const stopVid = (v: HTMLElement) => {
      v.classList.remove('playing')
      const sc = v.querySelector('.screen')
      if (sc) v.removeChild(sc)
    }
    $$('.vid').forEach(v =>
      v.addEventListener('click', e => {
        if ((e.target as HTMLElement).closest('.vx')) { e.preventDefault(); stopVid(v); return }
        if (v.classList.contains('playing')) return
        const trig = ((e.target as HTMLElement).closest('[data-yt],[data-video],[data-read]') as HTMLElement | null) ?? v
        const src = trig.dataset.video
        const yt = trig.dataset.yt
        const full = trig.dataset.read !== undefined ? v.querySelector('.sc-full') : null
        if (!src && !yt && !full) return
        $$('.vid.playing').forEach(stopVid)
        const screen = document.createElement('span')
        screen.className = 'screen'
        if (full) {
          // Tal 21.12 – written testimonial opens in full right on the phone screen
          screen.classList.add('read')
          screen.innerHTML = full.innerHTML
        } else if (yt) {
          const f = document.createElement('iframe')
          Object.assign(f, { src: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1&modestbranding=1`, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowFullscreen: true, title: 'המלצה בווידאו' })
          screen.appendChild(f)
        } else {
          const vid = document.createElement('video')
          Object.assign(vid, { src: src!, controls: true, autoplay: true, playsInline: true })
          vid.addEventListener('ended', () => stopVid(v))
          screen.appendChild(vid)
        }
        const x = document.createElement('span')
        x.className = 'vx'
        x.setAttribute('role', 'button')
        x.setAttribute('aria-label', 'סגירת הסרטון')
        x.textContent = '×'
        screen.appendChild(x)
        v.appendChild(screen)
        v.classList.add('playing')
      }, sig),
    )
    modal?.addEventListener('click', e => {
      const t = e.target as HTMLElement
      if (t === modal || t.closest('.x')) closeModal()
    }, sig)
    addEventListener('keydown', e => e.key === 'Escape' && closeModal(), sig)

    // soft parallax on decorative pieces
    const par = $$('[data-par]')
    let parQ = false
    if (par.length && !still)
      addEventListener('scroll', () => {
        if (parQ) return
        parQ = true
        requestAnimationFrame(() => {
          parQ = false
          par.forEach(el => {
            const r = el.getBoundingClientRect()
            if (r.bottom < -200 || r.top > innerHeight + 200) return
            el.style.translate = `0 ${((r.top + r.height / 2 - innerHeight / 2) * +el.dataset.par!).toFixed(1)}px`
          })
        })
      }, psig)

    // marquee – drifts on its own, speeds up and skews with scroll velocity
    const rows = $$('.marquee')
    if (rows.length && !still) {
      let vel = 0,
        last = scrollY,
        vis = false,
        raf = 0
      const st = rows.map(r => ({ r, t: $('.track', r)!, x: 0, dir: +(r.dataset.dir || 1), half: 0, items: undefined as HTMLElement[] | undefined }))
      const host = rows[0].closest('section') || rows[0]
      const vo = new IntersectionObserver(([e]) => {
        vis = e.isIntersecting
        if (vis) st.forEach(o => (o.half = o.t.scrollWidth / 2))
      })
      vo.observe(host)
      observe(vo)
      addEventListener('scroll', () => {
        vel += (scrollY - last) * 0.6
        last = scrollY
      }, psig)
      const tick = () => {
        raf = requestAnimationFrame(tick)
        if (!vis) return
        vel *= 0.9
        st.forEach(o => {
          const half = o.half || 1
          o.x = (o.x + o.dir * (0.6 + Math.abs(vel) * 0.08)) % half
          if (o.x < 0) o.x += half
          o.t.style.transform = `translate3d(${o.x}px,0,0)`
          if (o.r.classList.contains('arc')) {
            const cx = innerWidth / 2,
              half2 = innerWidth / 2
            ;(o.items ||= $$('.item', o.t)).forEach(it => {
              const r = it.getBoundingClientRect(),
                d = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - cx) / half2))
              const k = innerWidth < 700 ? 0.55 : 1,
                ad = Math.abs(d),
                near = Math.max(0, 1 - ad * 1.6)
              it.style.transform = `rotateY(${(d * -52 * k).toFixed(2)}deg) translateZ(${(-ad * 260 * k + near * 90).toFixed(1)}px) translateY(${(d * d * 34 * k).toFixed(1)}px) scale(${(1 + near * 0.22).toFixed(3)})`
              it.style.opacity = (1 - Math.min(ad, 1.4) * 0.38).toFixed(2)
              it.classList.toggle('front', ad < 0.2)
              it.style.zIndex = String(100 - Math.round(Math.abs(d) * 50))
            })
          }
        })
      }
      tick()
      cleanups.push(() => cancelAnimationFrame(raf))
    }

    // The pinned gift stage is empty at its top (the box is still closed), so
    // anchors to it land where the offer card is fully revealed (p ≈ .78, reveal complete).
    const anchorTarget = (el: HTMLElement): HTMLElement | number => {
      if (el.classList.contains('gift-stage') && !matchMedia('(max-width:980px)').matches) {
        const top = el.getBoundingClientRect().top + scrollY
        return top + 0.78 * (el.offsetHeight - innerHeight)
      }
      return el
    }

    // smooth anchor scrolling
    $$<HTMLAnchorElement>('a[href^="#"]').forEach(a =>
      a.addEventListener('click', e => {
        const t = a.getAttribute('href')!
        const l = lenis()
        const el = t.length > 1 ? $(t) : null
        if (l && el) {
          e.preventDefault()
          const target = anchorTarget(el)
          if (typeof target === 'number') l.scrollTo(target, { duration: 2 })
          else l.scrollTo(target, { offset: -90 })
        }
      }, sig),
    )
    // arriving from another page with a hash (e.g. /#gift)
    if (location.hash.length > 1) {
      timeout(() => {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
        if (!el) return
        const l = lenis()
        const target = anchorTarget(el)
        if (l) {
          if (typeof target === 'number') l.scrollTo(target, { immediate: true })
          else l.scrollTo(target, { offset: -90, immediate: true })
        } else if (typeof target === 'number') scrollTo(0, target)
        else el.scrollIntoView()
      }, 60)
    }

    // keep faces in frame – aim each cover-cropped photo at the face
    const focus = (img: HTMLImageElement) => {
      const bw = img.clientWidth,
        bh = img.clientHeight,
        iw = img.naturalWidth,
        ih = img.naturalHeight
      if (!bw || !bh || !iw) return
      const s = Math.max(bw / iw, bh / ih),
        W = iw * s,
        H = ih * s
      const ox = W > bw + 1 ? cl((+img.dataset.fx! * W - bw * 0.5) / (W - bw)) : 0.5
      const oy = H > bh + 1 ? cl((+img.dataset.fy! * H - bh * 0.4) / (H - bh)) : 0.5
      img.style.objectPosition = `${(ox * 100).toFixed(1)}% ${(oy * 100).toFixed(1)}%`
    }
    const faces = $$<HTMLImageElement>('img[data-fx]')
    const refocus = () => faces.forEach(focus)
    faces.forEach(i => i.addEventListener('load', () => focus(i), sig))
    onLoad(refocus)
    addEventListener('resize', refocus, psig)
    refocus()

    // about opening – the drop waits for Tal's photo, then falls and opens into it
    const dh = $('.drop-hero')
    const dhMobile = matchMedia('(max-width:980px)').matches
    if (dh) {
      const im = $<HTMLImageElement>('.shift img', dh),
        go = () => dh.classList.add('go')
      if (!im || im.complete) requestAnimationFrame(go)
      else {
        im.addEventListener('load', go, { once: true, signal: ac.signal })
        im.addEventListener('error', go, { once: true, signal: ac.signal })
        timeout(go, 3000)
      }
      if (dhMobile) timeout(() => dh.classList.add('open'), still ? 0 : 1400)
      if (!still && !dhMobile) {
        let q = false
        const upd = () => {
          q = false
          const r = dh.getBoundingClientRect(),
            span = dh.offsetHeight - innerHeight
          const p = cl(-r.top / span)
          dh.style.setProperty('--e', cl((p - 0.2) / 0.45).toFixed(3))
          dh.style.setProperty('--t', cl((p - 0.68) / 0.25).toFixed(3))
        }
        addEventListener('scroll', () => {
          if (!q) {
            q = true
            requestAnimationFrame(upd)
          }
        }, psig)
        upd()
      }
    }

    // gift stage – curtain parts, box opens, the offer rises
    const gs = $('.gift-stage')
    if (gs) {
      if (matchMedia('(max-width:980px)').matches) {
        // mobile: nothing is pinned – the box opens by itself once it is in view
        const set = (p: number) => {
          gs.style.setProperty('--b', cl(p / 0.3).toFixed(3))
          gs.style.setProperty('--l', cl((p - 0.3) / 0.2).toFixed(3))
          gs.style.setProperty('--o', cl((p - 0.4) / 0.25).toFixed(3))
          gs.style.setProperty('--r', cl((p - 0.62) / 0.38).toFixed(3))
          gs.classList.toggle('ready', p > 0.7)
        }
        set(still ? 1 : 0)
        if (!still) {
          const o = new IntersectionObserver(
            ([e], o) => {
              if (!e.isIntersecting) return
              o.disconnect()
              const t0 = performance.now(),
                D = 2400,
                ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)
              let raf = 0
              const step = (t: number) => {
                const k = cl((t - t0) / D)
                set(ease(k))
                if (k < 1) raf = requestAnimationFrame(step)
              }
              raf = requestAnimationFrame(step)
              cleanups.push(() => cancelAnimationFrame(raf))
            },
            { threshold: 0.3 },
          )
          o.observe(gs)
          observe(o)
        }
      } else {
        let q = false
        const upd = () => {
          q = false
          const r = gs.getBoundingClientRect()
          const p = still ? 1 : cl(-r.top / (gs.offsetHeight - innerHeight))
          gs.style.setProperty('--b', cl(p / 0.34).toFixed(3))
          gs.style.setProperty('--l', cl((p - 0.3) / 0.16).toFixed(3))
          gs.style.setProperty('--o', cl((p - 0.4) / 0.2).toFixed(3))
          gs.style.setProperty('--r', cl((p - 0.56) / 0.2).toFixed(3))
          gs.classList.toggle('ready', p > 0.66)
        }
        addEventListener('scroll', () => {
          if (!q) {
            q = true
            requestAnimationFrame(upd)
          }
        }, psig)
        upd()
      }
    }

    return () => {
      ac.abort()
      cleanups.forEach(f => f())
    }
  }, [pathname])

  return null
}
