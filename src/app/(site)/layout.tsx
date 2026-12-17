import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import SiteEffects from '@/components/site/SiteEffects'

// Every public page: the paper header, the page's own <main id="main">, the sage footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="sr" href="#main">דילוג לתוכן</a>
      <Header />
      {children}
      <Footer />
      <SiteEffects />
    </>
  )
}
