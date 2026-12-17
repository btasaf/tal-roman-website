import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import SiteEffects from '@/components/site/SiteEffects'
import Btn from '@/components/site/Btn'
import NotFoundSignal from '@/components/NotFoundSignal'
import '@/styles/pages/not-found.css'

// 404 – lives outside the (site) group, so it brings its own header, footer and motion.
export default function NotFound() {
  return (
    <>
      <NotFoundSignal />
      <a className="sr" href="#main">דילוג לתוכן</a>
      <Header />
      <main id="main" className="nf">
        <section className="ty-hero nf-hero">
          <div className="wrap ty-hgrid">
            <div className="ty-copy">
              <p className="nf-num rv" aria-hidden="true">
                4
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/img/heart.svg" alt="" />
                4
              </p>
              <h1 className="rv d1">
                הדף לא נמצא
                <span className="hand">אבל הדרך הביתה קצרה</span>
              </h1>
              <p className="lead rv d2">נראה שהדף שחיפשת לא כאן.</p>
              <div className="nf-btns rv d3">
                <Btn href="/" variant="red">חזרה לדף הבית</Btn>
                <Btn href="/sexacademy" variant="ghost">לקורסים ב-SexAcademy</Btn>
              </div>
            </div>
            <div className="ty-pic rv">
              <span className="ty-arch" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/img/soft-laugh2.webp" alt="" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SiteEffects />
    </>
  )
}
