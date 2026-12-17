'use client'

import { useEffect } from 'react'
import { notFoundSignal } from '@/lib/not-found-signal'

// Tells usePageView (parent effect) that this view is a 404 – child effects run first.
export default function NotFoundSignal() {
  useEffect(() => {
    notFoundSignal.set(window.location.href)
    return () => notFoundSignal.clear()
  }, [])
  return null
}
