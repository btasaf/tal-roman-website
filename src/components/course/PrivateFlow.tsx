// Tal 30.12: the private couples tantra WORKSHOP (not a course) – each part designed around its message
import { Fragment } from 'react'
import type { SalesPage } from '@/lib/sales-pages'

type Pv = NonNullable<SalesPage['pv']>
const mk = (s: string) => s.split(/(\*[^*]+\*)/).map((x, i) => x.startsWith('*') ? <mark key={i}>{x.slice(1, -1)}</mark> : <Fragment key={i}>{x}</Fragment>)
const CSS = (o: Record<string, string | number>) => o as React.CSSProperties

export function PvMiddle({ c, buy }: { c: SalesPage; buy: (l: string) => React.ReactNode }) {
  const v = c.pv as Pv
  return (
    <>
      {/* two kinds of couples – two silk threads that meet in one place */}
      <section className="pv-story">
        <div className="pv-story-in">
          <p className="pv-a"><i aria-hidden="true">💧</i>{v.story.a}</p>
          <svg className="pv-threads" viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true">
            <path className="t1" d="M40 10 C 140 10, 200 90, 300 120 S 460 200, 560 210" />
            <path className="t2" d="M560 10 C 460 10, 400 90, 300 120 S 140 200, 40 210" />
            <circle cx="300" cy="120" r="7" />
          </svg>
          <p className="pv-b"><i aria-hidden="true">🔥</i>{v.story.b}</p>
          <p className="pv-turn">{mk(v.story.turn)}</p>
          <div className="pv-flow">{v.story.flow.map((l, k) => <p key={k} style={CSS({ '--k': k })}>{mk(l)}</p>)}</div>
          <p className="pv-end">{mk(v.story.end)}</p>
        </div>
        <figure className="pv-tal" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/tal-green-cut.webp" alt="" loading="lazy" />
        </figure>
      </section>

      {/* the experience itself – over a slow sensual clip */}
      <section className="pv-deep">
        <div className="tk-deepv">
          <div className="tk-deepv-bg" aria-hidden="true"><video src={v.deep.video} poster={v.deep.poster} autoPlay muted loop playsInline preload="metadata" /></div>
          <h2>{c.deep.h.split(/(\*[^*]+\*)/).map((x, j) => x.startsWith('*') ? <span key={j} className="tk-fire-w"><mark className="tk-fire">{x.slice(1, -1)}</mark></span> : <Fragment key={j}>{x}</Fragment>)}</h2>
          <div className="tk-dp">
            {c.deep.p.map((p, i) => i === c.deep.p.length - 1
              ? <div key={p} className="tk-dp-frame"><p>{mk(p)}</p></div>
              : <p key={p}>{p.split(/(?<=\.)\s+/).map((s, k) => <span key={k} className="tk-dl" style={CSS({ '--k': k + i * 3 })}>{mk(s)} </span>)}</p>)}
          </div>
        </div>
      </section>

      {/* one evening, two parts – from the first glow to deep night */}
      <section className="pv-eve">
        <h2>{v.eveH}</h2>
        <div className="pv-eve-row">
          {v.parts.map((pt, k) => (
            <article key={pt.h} className={'pv-act pv-act' + (k + 1)}>
              <figure>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={pt.img} alt="" loading="lazy" /></figure>
              <span className="pv-act-k">{pt.k}</span>
              <h3>{pt.h}</h3>
              <p>{pt.p}</p>
            </article>
          ))}
          <span className="pv-inf" aria-hidden="true">∞</span>
        </div>
      </section>

      {/* you choose, I guide – a light dimmer for how much */}
      <section className="pv-guide">
        <div className="pv-guide-in">
          <h2>{v.guide.h}</h2>
          <p className="pv-q">{v.guide.q}</p>
          <div className="pv-dim" role="list">
            <span className="pv-dim-rail" aria-hidden="true"><b /></span>
            {v.guide.choices.map((x, k) => <span key={x} role="listitem" className="pv-dim-o" style={CSS({ '--k': k })}>{x}</span>)}
          </div>
          <p className="pv-note">{v.guide.note}</p>
        </div>
      </section>

      {/* what you take home – a constellation of glowing words */}
      <section className="pv-tools">
        <h2>{v.tools.h}</h2>
        <svg className="pv-sky" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="120,90 330,60 520,150 720,80 880,170 760,300 520,330 300,290 160,240 120,90" />
        </svg>
        <ul className="pv-stars">{v.tools.chips.map((x, k) => <li key={x} style={CSS({ '--k': k })}>{x}</li>)}</ul>
        <p className="pv-hand">{v.tools.hand}</p>
      </section>

      {/* is it for you – each line lights a small candle */}
      <section className="pv-fit">
        <h2>{c.fitH}</h2>
        <ul>{c.fit.map((g, k) => <li key={g} style={CSS({ '--k': k })}><i className="pv-flame" aria-hidden="true" />{g}</li>)}</ul>
        <div className="pv-buy">{buy(c.ctaFit ?? c.cta)}</div>
      </section>

      {/* the gift at the end – a love letter with a wax seal */}
      <section className="pv-letter">
        <div className="pv-env">
          <span className="pv-seal" aria-hidden="true">ט</span>
          <div className="pv-paper">
            <span className="pv-tag">{v.plan.tag}</span>
            <h2>{v.plan.h}</h2>
            <p>{mk(v.plan.p)}</p>
          </div>
        </div>
      </section>
    </>
  )
}

export function PvPrice({ c, buy }: { c: SalesPage; buy: (l: string) => React.ReactNode }) {
  const v = c.pv as Pv
  return (
    <section className="pv-price" aria-labelledby="pv-price-h">
      {/* the studio – a 'do not disturb' sign on the door */}
      <div className="pv-door">
        <span className="pv-hook" aria-hidden="true" />
        <div className="pv-sign">
          <b>{v.place.sign}</b>
          <p>{v.place.p}</p>
        </div>
      </div>
      <h2 id="pv-price-h">{v.priceH}</h2>
      <div className="pv-tix">
        {v.prices.map((p) => (
          <div key={p.t} className="pv-tic">
            <span className="pv-tic-t">{p.t}</span>
            <b className="pv-tic-v">{p.v}</b>
            <span className="pv-tic-s">{p.s}</span>
          </div>
        ))}
      </div>
      <div className="pv-price-buy">{buy(c.closeCta)}</div>
      <p className="pv-calm"><i aria-hidden="true">🤍</i>{v.calm}</p>
      <p className="pv-cancel">{v.cancel}</p>
    </section>
  )
}
