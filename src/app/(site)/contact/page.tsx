import type { Metadata } from 'next'
import { fetchSiteSettings } from '@/lib/queries'
import { cleanWhatsApp } from '@/lib/utils'
import Split from '@/components/site/Split'
import ContactPanelForm from '@/components/site/ContactPanelForm'
import '@/styles/pages/contact.css'

const DESC = 'יש לכם שאלה? רוצים להתחיל תהליך? צרו קשר עם טל רומן – מנטורית ליחסים ואינטימיות בריאה.'

export const metadata: Metadata = {
  title: 'צרו קשר',
  description: DESC,
  alternates: { canonical: 'https://www.talroman.com/contact' },
  openGraph: { title: 'צרו קשר | טל רומן', description: DESC, url: 'https://www.talroman.com/contact', locale: 'he_IL', type: 'website', images: ['/assets/img/soft-laugh2.webp'] },
}

export default async function ContactPage() {
  const settings = await fetchSiteSettings().catch(() => null)
  const wa = cleanWhatsApp(settings?.whatsapp)
  const instagram = settings?.instagram || 'https://www.instagram.com/talroman/'

  return (
    <main id="main">
      <section className="khero">
        <div className="kstage">
          <span className="giant-en" aria-hidden="true">
            <b>contact</b> <b>me</b>
          </span>
          <div className="kphoto">
            <span className="glow2" aria-hidden="true"></span>
            <img className="cut" src="/assets/img/soft-laugh2.webp" alt="טל רומן" fetchPriority="high" />
          </div>
          <div className="kcopy">
            <h1 className="h-xl" data-split="">
              <Split text="צרו קשר" />
            </h1>
            <p className="lead rv d1">יש לכם שאלה? רוצים להתחיל? כתבו לי.</p>
          </div>
        </div>
        <div className="kpanel">
          <ContactPanelForm tag={settings?.contactFormTag} status={settings?.contactFormStatus} />
          <ul className="kinfo" aria-label="פרטי התקשרות">
            {settings?.phone && (
              <li>
                <i>
                  <svg viewBox="0 0 24 24">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </i>
                <span>
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} dir="ltr">{settings.phone}</a>
                </span>
              </li>
            )}
            {wa && (
              <li>
                <i>
                  <svg viewBox="0 0 24 24">
                    <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" />
                  </svg>
                </i>
                <span>
                  <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">וואטסאפ</a>
                </span>
              </li>
            )}
            <li>
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" />
                </svg>
              </i>
              <span>
                <a href={instagram} target="_blank" rel="noopener noreferrer">אינסטגרם</a> ·{' '}
                <a href="https://www.facebook.com/tal.roman" target="_blank" rel="noopener noreferrer">פייסבוק</a>
              </span>
            </li>
          </ul>
        </div>
      </section>
    </main>
  )
}
