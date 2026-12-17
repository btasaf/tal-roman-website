'use client'

import { useEffect } from 'react'
import { useCrmTracking } from '@/hooks/useCrmTracking'

// Reports `click_buy_course/<slug>` for any `a[data-pay="<slug>"]` on the page
// (same event as BuyCourseButton), so server-rendered pay links are tracked too.
export default function TrackPayClicks() {
  const { track } = useCrmTracking()
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-pay]')
      const slug = a?.dataset.pay
      if (slug) track(`click_buy_course/${slug}`)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [track])
  return null
}
