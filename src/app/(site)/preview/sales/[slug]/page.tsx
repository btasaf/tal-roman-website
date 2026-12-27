import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SalesLanding from '@/components/course/SalesLanding'
import { SALES_PAGES } from '@/lib/sales-pages'

// Trial pages for Tal (27.12) – not linked anywhere and hidden from search engines until she approves them.
export const metadata: Metadata = { title: 'דף מכירה – תצוגה', robots: { index: false, follow: false } }
export const dynamicParams = false
export const generateStaticParams = () => SALES_PAGES.map((p) => ({ slug: p.slug }))

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = SALES_PAGES.find((p) => p.slug === slug)
  if (!c) notFound()
  return <SalesLanding c={c} />
}
