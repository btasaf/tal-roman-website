import { createHash } from 'crypto'
import { NextResponse } from 'next/server'
import quizContent from '@/lib/quiz-content.json'

// Signs a Bunny Stream embed URL for a quiz gift video.
// The Bunny library has embed token auth on, so URLs must be signed server-side.
// Only videos listed in quiz-content.json can be signed — never arbitrary IDs,
// since the same library holds the paid course videos.

const TOKEN_TTL_SECONDS = 6 * 60 * 60

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const path = searchParams.get('path') ?? ''
  const mode = searchParams.get('mode') ?? ''

  const paths = quizContent.paths as Record<string, { gift: Record<string, { bunnyVideoId: string | null }> }>
  const videoId = paths[path]?.gift?.[mode]?.bunnyVideoId
  if (!videoId) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  const libraryId = process.env.BUNNY_LIBRARY_ID
  const tokenKey = process.env.BUNNY_TOKEN_KEY
  if (!libraryId || !tokenKey) {
    console.error('gift-video: BUNNY_LIBRARY_ID / BUNNY_TOKEN_KEY not set')
    return NextResponse.json({ error: 'not configured' }, { status: 500 })
  }

  const expires = Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS
  const token = createHash('sha256').update(tokenKey + videoId + expires).digest('hex')
  const embedUrl =
    `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}` +
    `?token=${token}&expires=${expires}&autoplay=true&preload=true&responsive=true`

  return NextResponse.json({ embedUrl }, { headers: { 'Cache-Control': 'no-store' } })
}
