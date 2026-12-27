'use client'

import Arrow, { Lbl } from '@/components/site/Arrow'
import { useCrmTracking } from '@/hooks/useCrmTracking'

interface Props {
  href: string
  label?: string
  slug: string
  /** '' = green, 'red' = bordeaux (default), 'copper' (on bordeaux) */
  variant?: '' | 'red' | 'copper'
  className?: string
  arrow?: boolean
}

// Buy button – opens the purchase page in a new tab and reports `click_buy_course/<slug>` to the CRM.
export default function BuyCourseButton({ href, label, slug, variant = 'red', className = '', arrow = true }: Props) {
  const { track } = useCrmTracking()
  const cls = ['btn', variant, className].filter(Boolean).join(' ')
  return (
    <a
      className={cls}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track(`click_buy_course/${slug}`)}
    >
      <Lbl>{label || 'לרכישה עכשיו'}</Lbl>
      {arrow && <Arrow />}
    </a>
  )
}
