import 'react'

// allow CSS custom properties in style={{ '--img': 'url(...)' }}
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
