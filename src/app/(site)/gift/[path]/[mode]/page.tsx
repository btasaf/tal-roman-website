'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Script from 'next/script'
import quizContent from '@/lib/quiz-content.json'
import { useCrmTracking } from '@/hooks/useCrmTracking'
import Btn from '@/components/site/Btn'
import '@/styles/pages/gift-video.css'

type Mode = 'explore' | 'repair'
type Path = 'woman_self' | 'woman_partner' | 'man_self' | 'man_partner' | 'couple'

// Get target URL from content
function getTargetUrl(target: string): string {
  const targets = quizContent.targets as Record<string, string>
  return targets[target] || '/sexacademy'
}

// Bunny Stream player control (player.js protocol) — lets the audio-only overlay drive the iframe
const PLAYERJS_SRC = 'https://assets.mediadelivery.net/playerjs/playerjs-latest.min.js'

export default function GiftPage() {
  const params = useParams()
  const { track } = useCrmTracking()
  const thankYouRef = useRef<HTMLElement>(null)
  const [hasTrackedThankYou, setHasTrackedThankYou] = useState(false)

  const path = params.path as Path
  const mode = params.mode as Mode

  const [audioOnly, setAudioOnly] = useState(false)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [embedUrl, setEmbedUrl] = useState<string | null>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const playerRef = useRef<any>(null)

  // Validate path and mode
  const validPaths: Path[] = ['woman_self', 'woman_partner', 'man_self', 'man_partner', 'couple']
  const validModes: Mode[] = ['explore', 'repair']

  const isValidPath = validPaths.includes(path)
  const isValidMode = validModes.includes(mode)

  if (!isValidPath || !isValidMode) {
    return (
      <main id="main" className="gv">
        <p className="gv-404">הדף לא נמצא</p>
      </main>
    )
  }

  const pathData = quizContent.paths[path]
  const gift = pathData.gift[mode]
  const isCouple = path === 'couple'
  const hasSoftRow = pathData.softRow.length > 0

  // Track thank you view when it comes into view
  useEffect(() => {
    if (hasTrackedThankYou) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          track('thankyou_view', { path, mode })
          setHasTrackedThankYou(true)
        }
      },
      { threshold: 0.5 }
    )

    if (thankYouRef.current) {
      observer.observe(thankYouRef.current)
    }

    return () => observer.disconnect()
  }, [path, mode, track, hasTrackedThankYou])

  // Fetch the signed Bunny embed URL once the user hits play
  useEffect(() => {
    if (!videoPlaying || embedUrl || !gift.bunnyVideoId) return
    fetch(`/api/gift-video?path=${encodeURIComponent(path)}&mode=${encodeURIComponent(mode)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => setEmbedUrl(d.embedUrl))
      .catch((e) => console.error('Gift video load error:', e))
  }, [videoPlaying, embedUrl, gift.bunnyVideoId, path, mode])

  const initPlayer = () => {
    if (playerRef.current || !iframeRef.current || typeof window === 'undefined') return
    const playerjs = (window as any).playerjs
    if (playerjs) playerRef.current = new playerjs.Player(iframeRef.current)
  }

  // Initialize Bunny player control when iframe is ready
  useEffect(() => {
    if (!embedUrl) return
    initPlayer()
    // Retry in case the player.js script hasn't loaded yet
    const timeout = setTimeout(initPlayer, 1000)
    return () => clearTimeout(timeout)
  }, [embedUrl])

  const handlePlayVideo = () => {
    setVideoPlaying(true)
    setIsPaused(false)
    track('gift_play', { path, mode })
  }

  const handleAudioOnly = () => {
    setAudioOnly(true)
    track('gift_audio_only', { path, mode })
  }

  const handlePlayPause = () => {
    initPlayer()
    const player = playerRef.current
    if (!player) return
    if (isPaused) {
      player.play()
    } else {
      player.pause()
    }
    setIsPaused(!isPaused)
  }

  const handleSeek = (seconds: number) => {
    initPlayer()
    const player = playerRef.current
    if (!player) return
    // player.js getters are callback-based
    player.getCurrentTime((currentTime: number) => {
      player.setCurrentTime(Math.max(0, currentTime + seconds))
    })
  }

  const handlePrimaryCtaClick = () => {
    track('cta_primary_click', { path, mode, target: pathData.cta.target })
  }

  const handleSoftCtaClick = (label: string, target: string) => {
    track('cta_soft_click', { path, mode, label, target })
  }

  const speakerIcon = (
    <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M12 6v12" />
    </svg>
  )
  const playIcon = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
  // Tal behind a bordeaux veil – the face of the player before play and in audio-only mode
  const faceBg = <img className="bg" src="/assets/img/v-3.webp" alt="" aria-hidden="true" />

  return (
    <main id="main" className="gv">
      {/* Bunny Stream player control SDK */}
      <Script src={PLAYERJS_SRC} strategy="lazyOnload" />

      {/* Part 1: The Gift */}
      <section className="gv-hero">
        <div className="wrap">
          <div className="gv-stage rv">
            {/* Video Player */}
            <div className="gv-player">
              {!videoPlaying ? (
                // Poster/placeholder before play
                <div className="gv-face">
                  {faceBg}
                  <img className="heart" src="/assets/img/heart.svg" alt="" aria-hidden="true" />
                  <h1>{gift.title}</h1>

                  <div className="gv-acts">
                    {/* Play video button */}
                    <button type="button" onClick={handlePlayVideo} className="gv-pb play">
                      <span className="core">{playIcon}</span>
                      <span className="l">צפייה</span>
                    </button>

                    {/* Audio only button */}
                    <button
                      type="button"
                      onClick={() => { setAudioOnly(true); handlePlayVideo(); }}
                      className="gv-pb listen"
                    >
                      <span className="core">{speakerIcon}</span>
                      <span className="l">האזנה בלבד</span>
                    </button>
                  </div>

                  {gift.bunnyVideoId === null && (
                    <p className="soon">(הסרטון יתווסף בקרוב)</p>
                  )}
                </div>
              ) : (
                // Video/Audio playing
                gift.bunnyVideoId ? (
                  <>
                    {/* Bunny iframe - hidden when audio only */}
                    {embedUrl && (
                      <iframe
                        ref={iframeRef}
                        src={embedUrl}
                        onLoad={initPlayer}
                        className={audioOnly ? 'off' : undefined}
                        frameBorder="0"
                        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        title={gift.title}
                      />
                    )}
                    {/* Audio-only overlay with controls */}
                    {audioOnly && (
                      <div className="gv-face">
                        {faceBg}
                        <div className={`gv-wave${!isPaused ? ' on' : ''}`}>{speakerIcon}</div>
                        <p className="ttl">{gift.title}</p>
                        <p className="state">{isPaused ? 'מושהה' : 'מאזינים...'}</p>

                        {/* Playback controls */}
                        <div className="gv-ctrl">
                          {/* Rewind 10s */}
                          <button type="button" onClick={() => handleSeek(-10)} className="sk" aria-label="10 שניות אחורה">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M12.5 3C17.15 3 21.08 6.03 22.47 10.22L20.1 11C19.05 7.81 16.04 5.5 12.5 5.5C10.54 5.5 8.77 6.22 7.38 7.38L10 10H3V3L5.6 5.6C7.45 4 9.85 3 12.5 3Z" />
                              <path d="M7.5 12V18H9V12H7.5Z" />
                              <path d="M13.5 18C14.88 18 16 16.88 16 15.5V14.5C16 13.12 14.88 12 13.5 12H11V18H13.5ZM12.5 13.5H13.5C14.05 13.5 14.5 13.95 14.5 14.5V15.5C14.5 16.05 14.05 16.5 13.5 16.5H12.5V13.5Z" />
                            </svg>
                          </button>

                          {/* Play/Pause */}
                          <button type="button" onClick={handlePlayPause} className="pp" aria-label={isPaused ? 'המשך' : 'השהיה'}>
                            {isPaused ? (
                              playIcon
                            ) : (
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                              </svg>
                            )}
                          </button>

                          {/* Forward 10s */}
                          <button type="button" onClick={() => handleSeek(10)} className="sk" aria-label="10 שניות קדימה">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M11.5 3C6.85 3 2.92 6.03 1.53 10.22L3.9 11C4.95 7.81 7.96 5.5 11.5 5.5C13.46 5.5 15.23 6.22 16.62 7.38L14 10H21V3L18.4 5.6C16.55 4 14.15 3 11.5 3Z" />
                              <path d="M7.5 12V18H9V12H7.5Z" />
                              <path d="M13.5 18C14.88 18 16 16.88 16 15.5V14.5C16 13.12 14.88 12 13.5 12H11V18H13.5ZM12.5 13.5H13.5C14.05 13.5 14.5 13.95 14.5 14.5V15.5C14.5 16.05 14.05 16.5 13.5 16.5H12.5V13.5Z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="gv-face">
                    {faceBg}
                    <p className="ttl">{gift.title}</p>
                    <p className="soon">(הסרטון יתווסף בקרוב)</p>
                  </div>
                )
              )}
            </div>

            {/* Player caption and toggle button */}
            <div className="gv-cap">
              <p className="say">{quizContent.giftScreen.playerCaption}</p>

              {videoPlaying && (
                <button type="button" onClick={() => setAudioOnly(!audioOnly)} className="gv-toggle">
                  {audioOnly ? (
                    <>
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      הצג וידאו
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M12 6v12" />
                      </svg>
                      {quizContent.giftScreen.audioOnlyButton}
                    </>
                  )}
                </button>
              )}

              <p className="mail">{quizContent.giftScreen.emailReminder}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual separator */}
      <div className="gv-sep" aria-hidden="true">
        <img src="/assets/img/heart.svg" alt="" />
      </div>

      {/* Part 2: Thank You & Offer */}
      <section ref={thankYouRef} className="gv-ty">
        <div className="wrap">
          {/* Bridge */}
          <div className="gv-bridge rv">
            {pathData.bridge.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* Taste line + result line */}
          <p className="gv-taste rv">
            <b>
              {isCouple
                ? quizContent.thankYouScreen.tasteLine_couple
                : quizContent.thankYouScreen.tasteLine}
            </b>
            {' '}
            {pathData.resultLine[mode]}
          </p>

          {/* Recommendation */}
          <article className="ty-course rv">
            <div className="gv-rec">
              <span className="ty-cimg"><img src="/assets/img/big-671.webp" alt="" loading="lazy" /></span>
              <p>{pathData.recommendation[mode]}</p>
            </div>

            {/* Primary CTA button */}
            <div className="gv-go">
              <Btn
                href={getTargetUrl(pathData.cta.target)}
                variant="red"
                onClick={handlePrimaryCtaClick}
              >
                {pathData.cta.label}
              </Btn>
            </div>

            {/* Soft row (only if not empty) */}
            {hasSoftRow && (
              <div className="gv-soft">
                <p>{quizContent.thankYouScreen.softRowIntro}</p>
                <ul>
                  {pathData.softRow.map((item, i) => (
                    <li key={i}>
                      <Link
                        href={getTargetUrl(item.target)}
                        onClick={() => handleSoftCtaClick(item.label, item.target)}
                      >
                        <img src="/assets/img/heart.svg" alt="" aria-hidden="true" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </div>
      </section>
    </main>
  )
}
