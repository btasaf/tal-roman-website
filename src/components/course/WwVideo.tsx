'use client'

import { useRef, useState } from 'react'

// A course clip: elegant poster with a play button; plays with sound only when the visitor clicks.
export default function WwVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  return (
    <figure className={`ww-vid${playing ? ' is-on' : ''}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={playing}
        onEnded={() => setPlaying(false)}
      />
      {!playing && (
        <button
          type="button"
          className="ww-play"
          aria-label={`לצפייה: ${label}`}
          onClick={() => {
            setPlaying(true)
            ref.current?.play()
          }}
        >
          <span className="ring" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.8v12.4L18.5 12z" /></svg>
          </span>
        </button>
      )}
      <figcaption>{label}</figcaption>
    </figure>
  )
}
