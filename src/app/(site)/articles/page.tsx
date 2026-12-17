import type { Metadata } from 'next'
import { fetchBlogPosts } from '@/lib/queries'
import ArticlesClient from './ArticlesClient'
import '@/styles/pages/articles.css'

export const metadata: Metadata = {
  title: 'מאמרים | טל רומן',
  description: 'מחשבות, תובנות, ותשובות לשאלות שאנשים שואלים בשקט.',
  alternates: { canonical: 'https://www.talroman.com/articles' },
  openGraph: {
    title: 'מאמרים | טל רומן',
    description: 'מחשבות, תובנות, ותשובות לשאלות שאנשים שואלים בשקט.',
    url: 'https://www.talroman.com/articles',
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'מאמרים | טל רומן',
    description: 'מחשבות, תובנות, ותשובות לשאלות שאנשים שואלים בשקט.',
  },
}

export default async function ArticlesPage() {
  const posts = await fetchBlogPosts().catch(() => [])

  return (
    <main id="main" className="sx-page">
      <section className="sx-hero" aria-labelledby="sx-title">
        <div className="wrap">
          <p className="kicker rv">חשק לחקור. לגלות. לדעת.</p>
          <h1 id="sx-title" className="giant rv d1" style={{ '--img': 'url(/assets/img/sexi.webp)' }}>
            <span>סקסיפדיה</span>
          </h1>
          <p className="lead rv d2">
            תוכן מעשיר ומעצים בנושאים שהכי מסקרן לדבר עליהם, עם המון כלים, ידע ותובנות לחיים הרבה יותר מספקים.
          </p>
        </div>
      </section>

      <section className="sx-list" aria-label="מאמרים">
        <div className="wrap">
          {posts.length === 0 ? (
            <p className="sx-note">מאמרים בקרוב...</p>
          ) : (
            <ArticlesClient posts={posts} showSearch={posts.length >= 5} />
          )}
        </div>
      </section>
    </main>
  )
}
