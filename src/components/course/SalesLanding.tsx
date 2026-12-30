import { Fragment } from 'react'
import { PvMiddle, PvPrice } from './PrivateFlow'
import Btn from '@/components/site/Btn'
import WwOrderForm from '@/components/course/WwOrderForm'
import type { SalesPage } from '@/lib/sales-pages'
import '@/styles/pages/ww-hero.css'
import '@/styles/pages/ww-q-preview.css'
import '@/styles/pages/sl-themes.css'
import '@/styles/pages/sl-fx.css'

// Tal 27.12: one sales page for each of the other courses, built from the "מה נשים באמת רוצות במיטה" page
// (same sections and look), with each course's own copy, photo, price and grammar (her / both of you).

const ICONS = [
  <path key="a" d="M4 19V5a1 1 0 0 1 1-1h6v15H5a1 1 0 0 0-1 1Zm16 0V5a1 1 0 0 0-1-1h-6v15h6a1 1 0 0 1 1 1Z" />,
  <><circle cx="12" cy="12" r="8.5" /><path d="M10.5 9v6l4.5-3z" fill="currentColor" /></>,
  <path key="c" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  <><circle cx="8.5" cy="8" r="3" /><circle cx="15.5" cy="8" r="3" /><path d="M3 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M11 19c.6-3 2.3-5 4.5-5 2.7 0 4.9 2 5.5 5" /></>,
]
const UNDER = <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M196 10C120 2 50 4 4 14" /></svg>
// "*word*" in a line shimmers in gold with a hand-drawn underline
const line = (s: string) => s.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith('*') ? <em key={i} className="op3-real">{p.slice(1, -1)}{UNDER}</em> : p))

const wireY = (t: number) => 40 + Math.sin(t * Math.PI * 1.6) * 110 + t * 20
const BULBS = Array.from({ length: 22 }, (_, k) => [-20 + (k / 21) * 1480, wireY(k / 21) + 6] as const)
const WIRE = 'M' + Array.from({ length: 121 }, (_, i) => {
  const t = i / 120, seg = (t * 21) % 1
  return `${(-20 + t * 1480).toFixed(1)} ${(wireY(t) + Math.sin(seg * Math.PI) * 10 - 2).toFixed(1)}`
}).join(' L')

// a soft, silky ripple: an arc from her lips towards his ear, gently undulating
const SILK = (k: number) => 'M' + Array.from({ length: 41 }, (_, i) => {
  const a = ((68 + i * 2.3) * Math.PI) / 180, r = 60 + Math.sin(i * 0.47 + k * 1.1) * 3.2
  return `${(572 + Math.cos(a) * r).toFixed(1)} ${(700 + Math.sin(a) * r).toFixed(1)}`
}).join(' L')

const T = {
  f: { about: 'מי אני ולמה שתקשיבי לי?', review: 'ההמלצות של המשתתפות בקורס', start: 'בואי נתחיל', guard: '100% אחריות ל-14 ימים' },
  pl: { about: 'מי אני ולמה שתקשיבו לי?', review: 'ההמלצות של המשתתפים בקורס', start: 'בואו נתחיל', guard: '100% אחריות ל-14 ימים' },
}

// Tal 30.12: the opening words as an experience – a big photo of a couple with her thoughts popping up over it
// as bubbles, and her words beside it. All wording is Tal's (sent in chat 30.12).
const EQ_ICONS: Record<string, React.ReactNode> = {
  eye: <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />,
  two: <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M3 20c0-3 2.2-5 5-5s5 2 5 5 M11 20c0-3 2.2-5 5-5s5 2 5 5" />,
  fire: <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5Z" />,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  spark: <path d="M12 2c.7 5.3 3.3 8.3 10 10-6.7 1.7-9.3 4.7-10 10-.7-5.3-3.3-8.3-10-10 6.7-1.7 9.3-4.7 10-10Z" />,
}
const marks = (s: string) => s.split(/(\*[^*]+\*)/).map((x, i) => (x.startsWith('*') ? <mark key={i}>{x.slice(1, -1)}</mark> : x))

// Tal 30.12: the part after the opening, as she laid it out in her screen recording –
// her story beside the couple photo, then "the secret" centred, with the little equation of cards.
function IntroFlow({ f, photo }: { f: NonNullable<SalesPage['flow']>; photo?: string }) {
  return (
    <>
      <div className="sl-xp">
        <figure className="sl-xp-ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {photo && <img src={photo} alt="" loading="lazy" />}
        </figure>
        <div className="sl-story">
          <h2 className="sl-intro-h">{f.h.map((l, i) => <span key={i}>{l}</span>)}</h2>
          <p className="beat">{f.lines.map((l, i) => <span key={i}>{l}</span>)}</p>
          <p className="beat beat-card">{f.card.map((l, i) => <span key={i}>{l}</span>)}</p>
          <p className="beat beat-tease">{f.tease}</p>
        </div>
      </div>
      <div className="sl-eq">
        <h3>{f.h2.map((l, i) => <span key={i}>{marks(l)}</span>)}</h3>
        <p className="sl-eq-sub">{f.sub[0]} <span>{f.sub[1]}</span> {f.sub[2]}</p>
        <p className="sl-eq-lead">{f.lead.map((l, i) => <span key={i}>{marks(l)}</span>)}</p>
        <ol className="sl-eq-row">
          {f.eq.map(([ic, t], i) => (
            <li key={t} className={i === f.eq.length - 1 ? 'res' : ''} data-op={i === 0 ? '' : i === f.eq.length - 1 ? '=' : '+'}>
              <span className="ic">{EQ_ICONS[ic] ? <svg viewBox="0 0 24 24" aria-hidden="true">{EQ_ICONS[ic]}</svg> : <i aria-hidden="true">{ic}</i>}</span>
              <b>{t.split('\n').map((l, k) => <span key={k}>{l}</span>)}</b>
            </li>
          ))}
        </ol>
        <p className="sl-eq-outro">{f.outro}</p>
        <p className="sl-eq-big">
          <span className="txt" data-t={f.big}>{f.big}</span>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <i key={k} className="spk" style={{ '--k': k } as React.CSSProperties} aria-hidden="true" />)}
        </p>
      </div>
    </>
  )
}

export default function SalesLanding({ c }: { c: SalesPage }) {
  const t = T[c.who]
  const buy = (label: string) => <Btn href="#" variant="copper" arrow={false}>{label}</Btn>
  return (
    <div className={`sl sl-${c.slug} slt-${c.theme}`}>
      {/* ── opening ── */}
      <section className="op op3 op3-c">
        <div className="op3-embers" aria-hidden="true">
          {Array.from({ length: 18 }, (_, k) => <i key={k} style={{ '--k': k } as React.CSSProperties} />)}
        </div>
        <div className="op3-frame" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.photo} alt="" fetchPriority="high" />
          {c.theme === 'talk' && (
            // Tal 30.12: her voice – soft glowing ripples leaving the lips and flowing into his ear (drawn on the photo itself)
            <svg className="sl-voice2" viewBox="0 0 1236 1420" preserveAspectRatio="xMidYMax slice">
              <defs>
                <linearGradient id="slVg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFD3C2" /><stop offset=".5" stopColor="#FF7A8E" /><stop offset="1" stopColor="#C2183C" /></linearGradient>
                <radialGradient id="slVh"><stop offset="0" stopColor="#FF8DA0" stopOpacity=".75" /><stop offset="1" stopColor="#FF8DA0" stopOpacity="0" /></radialGradient>
              </defs>
              <circle className="haze" cx="572" cy="700" r="90" fill="url(#slVh)" />
              {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={SILK(k)} stroke="url(#slVg)" style={{ '--k': k } as React.CSSProperties} />)}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <circle key={'s' + k} className="sp" cx="572" cy="700" r={3 + (k % 3)} style={{ '--k': k, '--dx': `${-90 - ((k * 37) % 110)}px`, '--dy': `${170 + ((k * 53) % 160)}px` } as React.CSSProperties} />)}
            </svg>
          )}
        </div>
        {c.theme === 'mw' || c.pv ? (
          // Tal 30.12: instead of the fairy lights – rose-gold sparkles rising slowly and twinkling
          <div className="sl-petals" aria-hidden="true">
            {Array.from({ length: 22 }, (_, k) => (
              <svg key={k} viewBox="0 0 24 24" style={{ '--x': `${(k * 37) % 100}%`, '--w': `${k % 3 === 0 ? 10 + ((k * 7) % 4) * 6 : 10 + ((k * 7) % 5) * 3}px`, '--d': `${13 + ((k * 5) % 7) * 1.6}s`, '--dl': `${-k * 1.7}s` } as React.CSSProperties}>{k % 3 === 0 ? <circle cx="12" cy="12" r="7" /> : <path d="M12 0c.9 6.8 4.2 10.6 12 12-7.8 1.4-11.1 5.2-12 12-.9-6.8-4.2-10.6-12-12 7.8-1.4 11.1-5.2 12-12Z" />}</svg>
            ))}
          </div>
        ) : c.theme === 'talk' ? null : (
          <svg className="op3-lights" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
            <path d={WIRE} />
            {BULBS.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="5" style={{ '--k': k } as React.CSSProperties} />)}
          </svg>
        )}
        <div className="op3-copy">
          <p className="op-kick">{c.kick}</p>
          <h1 className="op-t"><span>{line(c.title[0])}</span><span>{line(c.title[1])}</span></h1>
          <p className="op-lead">{c.lead}</p>
          <div className="op-buy">{buy(c.cta)}</div>
        </div>
        <div className="op3-strip">
          <ul className="op3-feats">
            {[...c.feats, ...c.feats].map((f, k) => (
              <li key={k} aria-hidden={k >= c.feats.length || undefined} style={{ '--k': k % c.feats.length } as React.CSSProperties}>
                <i className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[k % 4]}</svg></i>
                <div><b>{f.t}</b><span>{f.d}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {c.pv ? <PvMiddle c={c} buy={buy} /> : (<>
      {/* ── the opening words, next to Tal ── */}
      <section className="q5 sl-intro">
        {c.talkIntro ? (
          <div className="tk-in">
            <div className="tk-top">
              <div className="tk-say">
                <h2 className="tk-h">{c.talkIntro.h}</h2>
                <p className="tk-lead">{c.talkIntro.lead.split('\n').map((l, i) => <span key={i}>{l.split(/(\^[^^]+\^)/).map((x, j) => x.startsWith('^') ? (
                  // Tal 30.12: the line starts as a soft whisper and swells into a glowing, pulsing climax
                  <b key={j} className="tk-wow">
                    {x.slice(1, -1).split(' ').map((w, k, a) => <span key={k} className={k === a.length - 1 ? 'w last' : 'w'} style={{ '--k': k } as React.CSSProperties}>{w}{k < a.length - 1 ? ' ' : ''}</span>)}
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => <i key={'s' + k} className="sp" style={{ '--k': k } as React.CSSProperties} aria-hidden="true" />)}
                  </b>
                ) : <Fragment key={j}>{marks(x)}</Fragment>)}</span>)}</p>
                <p className="tk-pre">{c.talkIntro.pre}</p>
                <ul className="tk-verbs">
                  {c.talkIntro.verbs.map(([ic, t], k) => (
                    <li key={t} style={{ '--k': k } as React.CSSProperties}>{EQ_ICONS[ic] ? <svg viewBox="0 0 24 24" aria-hidden="true">{EQ_ICONS[ic]}</svg> : <i className="em" aria-hidden="true">{ic}</i>}<span>{t}</span></li>
                  ))}
                </ul>
              </div>
              <figure className="tk-ph">
                <span className="tk-ph-ring" aria-hidden="true" />
                <span className="tk-ph-clip">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/img/talk-intro-whisper.webp" alt="" loading="lazy" />
                </span>
                {[0, 1, 2, 3, 4, 5, 6].map((k) => <i key={k} className="tk-ph-sp" style={{ '--k': k } as React.CSSProperties} aria-hidden="true" />)}
              </figure>
            </div>
            <p className="tk-punch">
              <span className="t">{c.talkIntro.punch.replace(/!$/, '')}</span>
              <span className="bang" aria-hidden="true">!</span>
              {[0, 1, 2, 3, 4, 5].map((k) => <i key={k} className="ray" style={{ '--k': k } as React.CSSProperties} aria-hidden="true" />)}
            </p>
            {c.games && (
              <div className="tk-games">
                <div className="tk-g-txt">
                  <span className="tk-g-tag">{c.games.tag}</span>
                  <h3>{c.games.h}</h3>
                  <p>{marks(c.games.p)}</p>
                  <ul>{c.games.chips.map((g) => <li key={g}>{g}</li>)}</ul>
                </div>
                <div className="tk-g-dev" aria-hidden="true">
                  <div className="tk-g-lap">
                    <div className="scr"><video src={c.games.video} poster={c.games.poster} autoPlay muted loop playsInline preload="metadata" /></div>
                    <span className="base" />
                  </div>
                  <div className="tk-g-ph"><div className="scr"><video src={c.games.videoM} poster={c.games.posterM} autoPlay muted loop playsInline preload="metadata" /></div></div>
                </div>
              </div>
            )}
            <div className="tk-panel">
              <h3>{c.talkIntro.h2}</h3>
              <div className="tk-types">
                <div className="tk-type"><i aria-hidden="true">{c.talkIntro.types[0][0]}</i><b>{c.talkIntro.types[0][1]}</b></div>
                <span className="tk-same">{c.talkIntro.same}</span>
                <div className="tk-type"><i aria-hidden="true">{c.talkIntro.types[1][0]}</i><b>{c.talkIntro.types[1][1]}</b></div>
              </div>
              <p className="tk-p">{marks(c.talkIntro.p)}</p>
              <span className="tk-line" aria-hidden="true" />
              <p className="tk-use">{c.talkIntro.useLead}</p>
              <ul className="tk-uses">
                {c.talkIntro.uses.map(([ic, t]) => <li key={t}><i aria-hidden="true">{ic}</i>{t}</li>)}
              </ul>
              <p className="tk-big">{c.talkIntro.big}</p>
            </div>
          </div>
        ) : c.introStyle === 'flow' && c.flow ? (
          <IntroFlow f={c.flow!} photo={c.introPhoto} />
        ) : (
          <div className="q5-talk">
            <div className="q5-say">
              <h2 className="sl-intro-h">{c.intro.h}</h2>
              <div className="q5-after">{c.intro.p.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
            <div className="q5-tal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/img/tal-green-cut.webp" alt="טל רומן" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="q5-tal-arm" src="/assets/img/tal-green-arm2.webp" alt="" aria-hidden="true" loading="lazy" />
            </div>
          </div>
          )}
        {c.deepPhoto && (
          <div className="sl-deep">
            <div className="sl-deep-in">
              <figure className="sl-deep-ph">
                <span className="glow" aria-hidden="true" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.deepPhoto} alt="טל רומן ובן זוגה" loading="lazy" />
              </figure>
              <div className="sl-deep-tx">
                <h2>{c.deep.h.replace(/\*/g, '')}</h2>
                {c.deep.p.map((p) => <p key={p}>{marks(p)}</p>)}
              </div>
            </div>
          </div>
        )}
        <div className="q5-band">
          <svg className="q5-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="fill" d="M0 70C360 10 1080 10 1440 70V120H0Z" />
            <path className="line" d="M-10 72C360 12 1080 12 1450 72" />
          </svg>
          <div className="q5-band-in">
            {!c.deepPhoto && (
            <div className={c.deepVideo ? 'tk-deepv' : undefined}>
              {c.deepVideo && (
                <div className="tk-deepv-bg" aria-hidden="true">
                  <video src={c.deepVideo.src} poster={c.deepVideo.poster} autoPlay muted loop playsInline preload="metadata" />
                </div>
              )}
            <header className="q-head q5-band-head">
              <h2>{c.deepVideo ? c.deep.h.split(/(\*[^*]+\*)/).map((x, j) => x.startsWith('*') ? (
                <span key={j} className="tk-fire-w"><mark className="tk-fire">{x.slice(1, -1)}</mark></span>
              ) : <Fragment key={j}>{x}</Fragment>) : c.deep.h.replace(/\*/g, '')}</h2>
              {c.deepVideo ? (
                <div className="tk-dp">
                  {c.deep.p.map((p, i) => (
                    <Fragment key={p}>
                      {(() => {
                        const para = <p>{p.split(/(?<=\.)\s+|\s+-\s+/).map((s, k) => <span key={k} className="tk-dl" style={{ '--k': k + i * 3 } as React.CSSProperties}>{marks(s)} </span>)}</p>
                        return i === c.deep.p.length - 1 && i > 0 ? (
                          <div className="tk-dp-frame">
                            {para}
                          </div>
                        ) : para
                      })()}
                    </Fragment>
                  ))}
                </div>
              ) : c.deep.p.map((p) => <p key={p}>{p.replace(/\*/g, '')}</p>)}
            </header>
            </div>
            )}
            <div className="q5-gain">
              {c.partsVideo && (
                <div className="sl-dream" aria-hidden="true">
                  <video src={c.partsVideo.src} poster={c.partsVideo.poster} autoPlay muted loop playsInline preload="metadata" />
                </div>
              )}
              <h3>{c.fitH}</h3>
              <ul className="sl-fit">{c.fit.map((g) => <li key={g}>{g}</li>)}</ul>

              <div className="q5-buy">{buy(c.ctaFit ?? c.cta)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── the chapters along the gold thread ── */}
      <section className="q6 sl-learn" aria-labelledby="sl-learn-h">
        <header className="q6-head">
          <h2 id="sl-learn-h">{c.learnH}</h2>
          {c.learnHead && (
            <>
              <p className="q6-stars" role="img" aria-label="5 כוכבים">{[0, 1, 2, 3, 4].map((s) => <svg key={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>)}</p>
              <p className="q6-lead">{c.learnHead.lead}</p>
              <ul className="q6-chips">{c.learnHead.chips.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="q6-when">{c.learnHead.when}</p>
            </>
          )}
        </header>
        {c.parts ? (
          <div className="sl-parts">
            {c.parts.map((pt, k) => (
              <article key={k} className="sl-part" style={{ '--k': k } as React.CSSProperties}>
                {c.moments && (
                  <div className="sl-laptop" aria-hidden="true">
                    <div className="scr">
                      {c.partCovers ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={c.partCovers[k]} alt="" loading="lazy" />
                          <div className="sl-cover">
                            <span className="n">חלק {k + 1}</span>
                            {pt.t && <strong className="t">{pt.t}</strong>}
                            <span className="play" />
                            <span className="len">{pt.len}</span>
                          </div>
                        </>
                      ) : k === 0
                        ? <video src={c.moments.video} poster={c.moments.poster} autoPlay muted loop playsInline preload="none" />
                        : c.moments.video2 ? <video src={c.moments.video2} poster={c.moments.laptop2} autoPlay muted loop playsInline preload="none" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={c.moments.laptop2 ?? c.moments.img1} alt="" loading="lazy" />}
                    </div>
                    <div className="base" />
                  </div>
                )}
                <header>
                  <span className="sl-part-n">חלק {k + 1}</span>
                  {pt.t && !c.partCovers && <h3 className="sl-part-t">{pt.t}{pt.note && <small> ({pt.note})</small>}</h3>}
                  <span className="sl-part-len">⏱ {pt.len}</span>
                </header>
                                <ul>
                  {pt.topics.map((i) => (
                    <li key={i}>
                      <b>{c.chapters[i].t}</b>
                      {c.chapters[i].p && <span>{marks(c.chapters[i].p)}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : (
        <ol className="q6-path">
          {c.chapters.map((m, i) => (
            <li key={m.t} className="q6-ch">
              {m.img && (
                <div className="q6-pic">
                  <div className="q6-scr">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.img} alt={`מתוך פרק ${i + 1} בקורס`} loading="lazy" />
                    <span className="q6-band">פרק #{i + 1}</span>
                  </div>
                  <span className="q6-base" aria-hidden="true" />
                </div>
              )}
              <span className="q6-dot" aria-hidden="true">{i + 1}</span>
              <div className="q6-txt">
                <span className="q6-n">פרק {i + 1}</span>
                <h3>{m.t}</h3>
                {m.p && <p>{marks(m.p)}</p>}
              </div>
            </li>
          ))}
        </ol>
        )}
        <div className="q6-cta">{buy(c.ctaLearn ?? c.cta)}</div>
      </section>

      </>)}

      {/* ── what participants say: waiting for this course's own screenshots ── */}
      <section className="q8" aria-labelledby="sl-rev-h">
        <svg className="q8-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill" d="M0 70C360 10 1080 10 1440 70V120H0Z" />
          <path className="line" d="M-10 72C360 12 1080 12 1450 72" />
        </svg>
        <div className="q8-in">
          <h2 id="sl-rev-h">{c.reviewsH}</h2>
            <p className="q6-stars sl-rev-stars" role="img" aria-label="5 כוכבים">{[0, 1, 2, 3, 4].map((s) => <svg key={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>)}</p>
          {c.reviews ? (
            <div className="q8-rows">
              {[c.reviews.slice(0, Math.ceil(c.reviews.length / 2)), c.reviews.slice(Math.ceil(c.reviews.length / 2))].map((row, r) => (
                <div key={r} className={`q8-row${r ? ' rev' : ''}`}>
                  <div className="q8-track">
                    {/* Tal 30.12: four copies so a short row never leaves a gap */}
                    {[...row, ...row, ...row, ...row].map(([src, w, h], k) => (
                      <figure key={k} className="q8-card" style={h / w > 0.8 ? { width: Math.round(300 * w / h) } : undefined} aria-hidden={k >= row.length || undefined}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} width={w} height={h} alt={k < row.length ? 'צילום מסך של המלצה על הקורס' : ''} loading="lazy" />
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : <div className="sl-wait"><p>כאן ייכנסו צילומי המסך של {t.review}</p></div>}
        </div>
      </section>

      {!c.pv && (<>
      {/* ── a taste: a short clip from one of the chapters ── */}
      <section className="q9" aria-labelledby="sl-taste-h">
        <svg className="q9-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill" d="M0 70C360 10 1080 10 1440 70V120H0Z" />
          <path className="line" d="M-10 72C360 12 1080 12 1450 72" />
        </svg>
        <div className="q9-in">
          <h2 id="sl-taste-h">{c.tasteH}</h2>
          {c.tasteVideo ? (
            <div className="q9-frame sl-taste-v">
              <video src={c.tasteVideo.src} poster={c.tasteVideo.poster} controls playsInline preload="none" />
            </div>
          ) : (
          <div className="q9-frame sl-wait-v">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.photo} alt="" loading="lazy" />
            <span className="sl-play" aria-hidden="true" />
            <p>כאן ייכנס סרטון טעימה מתוך הקורס</p>
          </div>
          )}
          <div className="q9-cta">{buy(c.tasteCta)}</div>
        </div>
      </section>

      </>)}

      {/* ── who I am ── */}
      <section className="q12" aria-labelledby="sl-me-h">
        <div className="q12-in">
          <div className="q12-pics">
            <span className="q12-blob" aria-hidden="true" /><span className="q12-blob-line" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <figure className="q12-main q12-cut"><img src="/assets/img/ww-me-shirt-cut.webp" alt="טל רומן" loading="lazy" /></figure>
          </div>
          <div className="q12-tx">
            <h2 id="sl-me-h">{t.about}</h2>
            <p className="q12-hi">נעים מאוד, אני <b>טל רומן</b>.</p>
            <p>אני מנחה, מרצה ומלווה בתחומי היחסים והמיניות הבריאה כבר <b>מעל לעשור</b>.</p>
            <p>לאורך השנים הנחיתי סדנאות וקורסים, וליוויתי <b>עשרות אלפי גברים, נשים וזוגות</b> בארץ ובחו"ל שהרגישו שמשהו במיטה כבר לא עובד כמו פעם, ורצו להחזיר את התשוקה, את הקרבה ואת החשק.</p>
            <p>עליתי על במות של כנסים מקצועיים מול אלפי אנשים, הנחיתי בפסטיבלים בארץ ובעולם, ודיברתי על זה גם באתרי החדשות הגדולים בארץ וברשתות החברתיות.</p>
          </div>
        </div>
        <div className="q12-shots">
          {/* eslint-disable @next/next/no-img-element */}
          <figure><img src="/assets/img/ww-me-ynet.webp" alt="טל באולפן ynet live" loading="lazy" /></figure>
          <figure><img src="/assets/img/ww-me-hall.webp" alt="טל מרצה מול אולם מלא" loading="lazy" /></figure>
          <figure><img src="/assets/img/ww-me-stage.webp" alt="טל מרצה בכנס" loading="lazy" /></figure>
          <figure className="mag"><img src="/assets/img/ww-me-laisha3.webp" alt="כתבה על טל במגזין לאשה" loading="lazy" /></figure>
          {/* eslint-enable @next/next/no-img-element */}
        </div>
        <div className="q12-press">
          <p>התארחתי גם ב:</p>
          <div className="q12-logos">
            {['keshet12', 'mako', 'kan11', 'ynet', 'at', 'laisha', 'sexapil', 'sheee', '102fm'].map((l) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={l} src={`/assets/img/logos/${l}.webp`} alt={l} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* ── the offer: price, discreet order box, guarantee ── */}
      <div className="q1513">
        {c.pv ? <PvPrice c={c} buy={buy} /> : (
        <section className="q13" aria-labelledby="sl-price-h">
          <svg className="q13-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="fill" d="M0 100V60C360 0 1080 0 1440 60V100Z" />
            <path className="line" d="M-10 62C360 2 1080 2 1450 62" />
          </svg>
          <div className="q13-card">
            <h2 id="sl-price-h">אז כמה זה עולה?</h2>
            <p className="q13-price">
                            <span className="now">{c.price.now}{c.price.was && <small className="only"> בלבד</small>}</span>
              {c.price.was && <span className="was">במקום <span className="old">{c.price.was}<i aria-hidden="true" /></span></span>}
            </p>
            <WwOrderForm who={c.who} />
            <div className="q13-guard">
              <span className="q13-seal" aria-hidden="true"><b>100%</b><small>אחריות</small></span>
              <p><b>100% אחריות!</b> <span dangerouslySetInnerHTML={{ __html: c.guarantee }} /></p>
            </div>
          </div>
        </section>
        )}
      </div>

      {/* ── questions and answers ── */}
      <section className="q14" aria-labelledby="sl-faq-h">
        <div className="q14-in">
          <h2 id="sl-faq-h">שאלות ותשובות</h2>
          <div className="q14-list">
            {c.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<i aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── last call ── */}
      <section className="q16" aria-labelledby="sl-close-h">
        <video className="q16-bg" src="/assets/video/ww-ms-back.mp4" poster="/assets/img/ww-ms-back-poster.webp" autoPlay muted loop playsInline preload="none" aria-hidden="true" />
        <span className="q16-glow" aria-hidden="true" />
        <span className="q16-sparks" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</span>
        <div className="q16-in">
          <h2 id="sl-close-h">{c.closeH}</h2>
          <p className="q16-hand-w"><span className="q16-hand">{t.start} <span dir="ltr">:)</span></span></p>
          {buy(c.closeCta)}
          {!c.pv && <p className="q16-g"><span aria-hidden="true">✔</span> {t.guard}</p>}
        </div>
      </section>
    </div>
  )
}
