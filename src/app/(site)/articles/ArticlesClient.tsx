'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from '@/components/SanityImage'
import type { BlogPost } from '@/lib/types'
import { getImageUrl } from '@/lib/image-utils'
import Arrow from '@/components/site/Arrow'

// Designer photos of Tal, used when an article has no thumbnail in Sanity
// Tal 28.12: free stock couple photos chosen per article (Pexels)
const ARTICLE_IMGS: Record<string, string> = {
  'how-to-fight-right-for-men': '/assets/img/article-how-to-fight-right-for-men.webp',
  'how-to-fight-right-for-women': '/assets/img/article-how-to-fight-right-for-women-2.webp',
  'how-to-bring-back-passion': '/assets/img/article-how-to-bring-back-passion-2.webp',
  'why-she-doesnt-want-sex': '/assets/img/article-why-she-doesnt-want-sex.webp',
}
const FALLBACK_IMGS = ['/assets/img/soft-laugh2.webp', '/assets/img/side-1.webp', '/assets/img/soft-wine.webp', '/assets/img/side-8.webp', '/assets/img/ab-7.webp', '/assets/img/hero-3.webp']

function formatDate(iso?: string) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('he-IL', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function ArticlesClient({ posts, showSearch = true }: { posts: BlogPost[], showSearch?: boolean }) {
  const [search, setSearch] = useState('')

  const filtered = posts.filter((p) => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      p.title.toLowerCase().includes(q) ||
      (p.excerpt ?? '').toLowerCase().includes(q)
    )
  })

  // First card is featured only when the list isn't being filtered
  const featured = !search.trim()

  return (
    <div className="sx-browse">
      {/* Search — only shown when enough posts to make it useful */}
      {showSearch && (
        <div className="sx-search rv">
          <label htmlFor="sx-q" className="sr">חיפוש מאמרים</label>
          <input
            id="sx-q"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="חיפוש מאמרים..."
          />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      )}

      {/* Results count */}
      {search.trim() && (
        <p className="sx-count" aria-live="polite">
          {filtered.length} תוצאות עבור &quot;{search}&quot;
        </p>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="sx-empty">
          <p>לא נמצאו מאמרים</p>
          <button type="button" onClick={() => setSearch('')}>נקה חיפוש</button>
        </div>
      )}

      {/* Cards */}
      <ul className="sx-grid">
        {filtered.map((post, i) => {
          const isFeat = featured && i === 0
          const imgUrl = getImageUrl(post.thumbnail, isFeat ? 'detail' : 'media') ?? ARTICLE_IMGS[post.slug] ?? FALLBACK_IMGS[posts.indexOf(post) % FALLBACK_IMGS.length]
          const date = formatDate(post.publishedAt)
          return (
            <li key={post.slug} className={`rv d${(i % 3) + 1}${isFeat ? ' feat' : ''}`}>
              <Link href={`/articles/${post.slug}`} className="sx-card">
                <div className="img">
                  <Image
                    src={imgUrl}
                    alt=""
                    fill
                    sizes={isFeat ? '(max-width: 980px) 100vw, 640px' : '(max-width: 980px) 100vw, 400px'}
                  />
                </div>
                <div className="body">
                  {date && <time dateTime={post.publishedAt}>{date}</time>}
                  <h2>{post.title}</h2>
                  {post.excerpt && <p>{post.excerpt}</p>}
                  <span className="more">
                    קרא עוד
                    <Arrow />
                  </span>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>

      {/* Coming soon note when few articles */}
      {!showSearch && posts.length > 0 && (
        <p className="sx-note">מאמרים נוספים בקרוב...</p>
      )}
    </div>
  )
}
