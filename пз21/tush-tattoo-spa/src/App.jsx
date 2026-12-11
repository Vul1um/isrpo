import { useEffect, useState } from 'react'
import { scrollToId } from './utils.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Styles from './components/Styles.jsx'
import Gallery from './components/Gallery.jsx'
import Masters from './components/Masters.jsx'
import Steps from './components/Steps.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import Booking from './components/Booking.jsx'
import Footer from './components/Footer.jsx'
import Icon from './components/icon.jsx'

const ITEMS = ['ОЛДСКУЛ', 'БЛЭКВОРК', 'ДОТВОРК', 'ЛАЙНВОРК', 'КАВЕР-АП', 'ЭСКИЗЫ НА ЗАКАЗ']

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map(k => (
          <div className="marquee-half" key={k}>
            {ITEMS.map(t => <span key={t}>{t}<Icon name="spark" size={13}/></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

function ScrollTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <button className={`scrolltop ${show ? 'show' : ''}`} aria-label="Наверх"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <Icon name="up" size={18}/>
    </button>
  )
}

export default function App() {
  const goBook = () => scrollToId('booking')
  return (
    <>
      <a className="skip" href="#main">К содержимому</a>
      <div className="bg" aria-hidden="true">
        <span className="bg-blob bg-blob--a"/><span className="bg-blob bg-blob--b"/><span className="bg-blob bg-blob--c"/>
      </div>
      <div className="grain" aria-hidden="true"/>
      <Header onBook={goBook}/>
      <main id="main">
        <Hero onBook={goBook} onFlash={() => scrollToId('flash')}/>
        <Marquee/>
        <Styles/>
        <Gallery/>
        <Masters/>
        <Steps/>
        <Reviews/>
        <Faq/>
        <Booking/>
      </main>
      <Footer/>
      <ScrollTop/>
    </>
  )
}