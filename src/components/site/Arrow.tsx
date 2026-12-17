// The arrow at the end of every button label – points left (forward in RTL).
export default function Arrow() {
  return (
    <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M20 12H4m6-6-6 6 6 6" />
    </svg>
  )
}

// Button label that rolls on hover (.btn .lbl in site.css).
export function Lbl({ children }: { children: string }) {
  return (
    <span className="lbl" data-t={children}>
      <span>{children}</span>
    </span>
  )
}
