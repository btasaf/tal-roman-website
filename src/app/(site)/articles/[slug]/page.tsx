import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from '@/components/SanityImage'
import Link from 'next/link'
import { PortableText } from '@portabletext/react'
import mammoth from 'mammoth'
import { fetchBlogPostBySlug, fetchBlogPosts } from '@/lib/queries'
import { getImageUrl } from '@/lib/image-utils'
import ArticleGiftSidebar from '@/components/ArticleGiftSidebar'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import type { BlogPost } from '@/lib/types'
import Arrow from '@/components/site/Arrow'
import Btn from '@/components/site/Btn'
import '@/styles/pages/article.css'

interface Props { params: Promise<{ slug: string }> }

// Don't generate pages for unknown slugs - return 404 immediately
export const dynamicParams = false

export async function generateStaticParams() {
  const posts: BlogPost[] = await fetchBlogPosts().catch(() => [])
  const params = posts.map((p) => ({ slug: p.slug }))
  return params.length > 0 ? params : [{ slug: '__placeholder__' }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await fetchBlogPostBySlug(decodeURIComponent(slug)).catch(() => null)
  if (!post) return { title: 'מאמר לא נמצא' }

  const imageUrl = getImageUrl(post.thumbnail, 'detail')

  const canonicalUrl = `https://www.talroman.com/articles/${slug}`
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: canonicalUrl,
      locale: 'he_IL',
      publishedTime: post.publishedAt,
      authors: ['טל רומן'],
      ...(imageUrl ? { images: [{ url: imageUrl, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  }
}

function processHyperlinks(html: string): string {
  return html.replace(/<a\s+href="(https?:\/\/[^"]+)"/g, (_, url) => {
    const isInternal = url.includes('talroman.com')
    if (isInternal) return `<a href="${url}"`
    return `<a href="${url}" target="_blank" rel="noopener noreferrer"`
  })
}

// The page title is the only <h1>; headings inside the document start at <h2>
function demoteH1(html: string): string {
  return html.replace(/<(\/?)h1(\s|>)/g, '<$1h2$2')
}

async function parseDocx(url: string): Promise<string | null> {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const arrayBuffer = await res.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const { value } = await mammoth.convertToHtml({ buffer })
    return value ? processHyperlinks(value) : null
  } catch (err) {
    console.error('[parseDocx] failed:', err)
    return null
  }
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const post = await fetchBlogPostBySlug(decodeURIComponent(slug)).catch(() => null)
  if (!post) notFound()

  const imageUrl = getImageUrl(post.thumbnail, 'detail')
  console.log('[article] docxFileUrl:', post.docxFileUrl)
  const docxHtml = post.docxFileUrl ? await parseDocx(post.docxFileUrl) : null
  console.log('[article] docxHtml length:', docxHtml?.length ?? 'null')

  const articleUrl = `https://www.talroman.com/articles/${slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    url: articleUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    author: { '@type': 'Person', name: 'טל רומן', url: 'https://www.talroman.com' },
    datePublished: post.publishedAt,
    ...(imageUrl ? { image: imageUrl } : {}),
  }

  return (
    <main id="main" className="ar-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbJsonLd items={[
        { name: 'דף הבית', url: 'https://www.talroman.com' },
        { name: 'מאמרים', url: 'https://www.talroman.com/articles' },
        { name: post.title, url: `https://www.talroman.com/articles/${slug}` },
      ]} />

      <header className="ar-head">
        <div className="wrap">
          <Link href="/articles" className="ar-back rv">
            <Arrow />
            כל המאמרים
          </Link>
          <p className="ar-meta rv d1">
            <span>סקסיפדיה</span>
            {post.publishedAt && (
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('he-IL', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
            )}
          </p>
          <h1 className="rv d1">{post.title}</h1>
          {post.excerpt && <p className="lead rv d2">{post.excerpt}</p>}
        </div>
      </header>

      {imageUrl && (
        <div className="wrap ar-cover rv d2">
          <div className="img">
            <Image src={imageUrl} alt={post.title} fill priority sizes="(max-width: 1240px) 100vw, 1100px" />
          </div>
        </div>
      )}

      {/* Content + Sidebar */}
      <div className="wrap ar-layout">
        <article className="ar-text">
          {docxHtml ? (
            <div dangerouslySetInnerHTML={{ __html: demoteH1(docxHtml) }} />
          ) : post.body ? (
            <PortableText value={post.body} />
          ) : (
            <p className="ar-soon">תוכן המאמר בקרוב...</p>
          )}
          <div className="ar-end">
            <Btn href="/articles" variant="ghost">כל המאמרים</Btn>
          </div>
        </article>

        {/* Floating gift sidebar */}
        <ArticleGiftSidebar articleSlug={slug} />
      </div>
    </main>
  )
}
