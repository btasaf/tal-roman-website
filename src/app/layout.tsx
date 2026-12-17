import type { Metadata, Viewport } from 'next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { fetchSiteSettings } from '@/lib/queries'
import PageViewTracker from '@/components/PageViewTracker'
import AgentationWrapper from '@/components/AgentationWrapper'
import './globals.css'
import '@/styles/site.css'
import '@/styles/site-extra.css'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSiteSettings().catch(() => null)
  const title = settings?.seoTitle ?? 'טל רומן | מנטורית ליחסים ואינטימיות בריאה'
  const description = settings?.seoDescription ?? 'מיניות היא כלי מדהים ליצירת חיים מלאי תשוקה וחיבור. טל רומן – מנטורית ליחסים ואינטימיות בריאה.'
  return {
    metadataBase: new URL('https://www.talroman.com'),
    title: { default: title, template: '%s | טל רומן' },
    description,
    openGraph: {
      locale: 'he_IL',
      type: 'website',
      siteName: 'טל רומן',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', images: ['/og-image.jpg'] },
  }
}

export const viewport: Viewport = { themeColor: '#FAF5EF' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preload" href="/assets/img/logo-art.webp" as="image" />
      </head>
      <body>
        <PageViewTracker />
        {children}
        <AgentationWrapper />
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  )
}
