import { Fragment } from 'react'

// A headline that rises in word by word ([data-split] in the preview).
// `delay` = how many word-steps (0.09s each) to wait, so consecutive lines continue the cascade.
export default function Split({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.trim().split(/\s+/)
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="split-l" style={{ animationDelay: `${((delay + i) * 0.09).toFixed(2)}s` }}>
            {w}
          </span>
        </Fragment>
      ))}
    </>
  )
}
