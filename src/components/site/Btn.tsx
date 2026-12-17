import Link from 'next/link'
import Arrow, { Lbl } from './Arrow'

type Props = {
  href: string
  children: string
  /** '' = green, 'red' = bordeaux (buy / sign up), 'copper' (on bordeaux), 'ghost' (outline) */
  variant?: '' | 'red' | 'copper' | 'ghost'
  className?: string
  arrow?: boolean
  external?: boolean
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'>

// The site's button (.btn). Internal links use next/link, external ones open in a new tab.
export default function Btn({ href, children, variant = '', className = '', arrow = true, external, ...rest }: Props) {
  const cls = ['btn', variant, className].filter(Boolean).join(' ')
  const inner = (
    <>
      <Lbl>{children}</Lbl>
      {arrow && <Arrow />}
    </>
  )
  const isExternal = external ?? /^https?:\/\//.test(href)
  if (isExternal)
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {inner}
      </a>
    )
  if (href.startsWith('#'))
    return (
      <a className={cls} href={href} {...rest}>
        {inner}
      </a>
    )
  return (
    <Link className={cls} href={href} {...rest}>
      {inner}
    </Link>
  )
}
