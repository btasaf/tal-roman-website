import Link from 'next/link'
import { fetchSiteSettings } from '@/lib/queries'
import { SOCIAL_LINKS } from '@/lib/constants'
import { cleanWhatsApp } from '@/lib/utils'
import { NAV_ALL } from './nav'
import NewsletterForm from './NewsletterForm'

const ICONS: Record<string, string> = {
  instagram:
    'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C3.6 2.3 2.3 3.6 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 4.3 1.5 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c4.3-.2 5.6-1.5 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-4.3-1.5-5.6-5.8-5.8C15 2 14.7 2 12 2z',
  facebook: 'M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.5 2 10.6 3.8 10.6 6.2V8H8v3h2.6v11H14V11h2.7l.4-3z',
  tiktok:
    'M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.3 6.3 0 1 0 5.3 6.2V8.6a7.7 7.7 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.4z',
  whatsapp:
    'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z',
}

const SOCIAL_ORDER = ['instagram', 'facebook', 'tiktok', 'whatsapp']
const SOCIAL_LABELS: Record<string, string> = { instagram: 'אינסטגרם', facebook: 'פייסבוק', tiktok: 'טיקטוק', whatsapp: 'וואטסאפ' }

export default async function Footer() {
  const settings = await fetchSiteSettings().catch(() => null)
  const wa = cleanWhatsApp(settings?.whatsapp)
  const social = SOCIAL_ORDER.map(k => SOCIAL_LINKS.find(s => s.icon === k)).filter(Boolean) as (typeof SOCIAL_LINKS)[number][]

  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="top">
          <div>
            <div className="big-logo">
              <span className="disc">
                <img className="pop" src="/assets/img/logo-art.webp" alt="" />
              </span>
            </div>
            <h3>תוכן מעורר ועוד המון כלים ותרגילים מחכים לך כאן:</h3>
            <NewsletterForm />
          </div>
          <div>
            <h4>ניווט</h4>
            <ul>
              {NAV_ALL.map(l => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>פרטי התקשרות</h4>
            <ul>
              {settings?.phone && (
                <li>
                  טלפון – <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} dir="ltr">{settings.phone}</a>
                </li>
              )}
              {wa && (
                <li>
                  וואטסאפ – <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">לשליחת הודעה</a>
                </li>
              )}
              <li>
                <Link href="/contact">לטופס יצירת קשר</Link>
              </li>
            </ul>
            <div className="social">
              {social.map(s => (
                <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={SOCIAL_LABELS[s.icon]}>
                  <svg viewBox="0 0 24 24">
                    <path d={ICONS[s.icon]} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="bottom">
          <span>© טל רומן</span>
          <span>
            <Link href="/accessibility">הצהרת נגישות</Link>
            {' · '}
            <a href="/privacy">מדיניות פרטיות</a>
          </span>
          <span>
            <a href="https://s-lerman.com/" target="_blank" rel="noopener">עיצוב ובניה סטודיו בי בראנד - שרון לרמן</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
