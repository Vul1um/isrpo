import { useEffect, useId, useState } from 'react'
import { NAV, CONTACTS } from '../data.js'
import { scrollToId } from '../utils.js'
import Icon from './icon.jsx'

function LogoSvg() {
  const g = useId()
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF3B4E"/><stop offset="1" stopColor="#C21F35"/>
        </linearGradient>
      </defs>
      <path d="M20 4 C20 4 8 20 8 27 a12 12 0 0 0 24 0 C32 20 20 4 20 4Z" fill={`url(#${g})`}/>
      <path d="M26 14 L15 27" stroke="#EFE6D6" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="14" cy="28" r="2" fill="#EFE6D6"/>
    </svg>
  )
}

export default function Header({ onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let raf = 0
    const on = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        setScrolled(y > 14)
        const h = document.documentElement.scrollHeight - window.innerHeight
        setProgress(h > 0 ? Math.min(1, y / h) : 0)
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-38% 0px -55% 0px' })
    const ids = [...NAV.map(n => n.id), 'booking']
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const esc = e => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', esc) }
  }, [open])

  const go = (e, id) => { e.preventDefault(); scrollToId(id) }

  return (
    <header className={`hdr ${scrolled ? 'hdr--solid' : ''}`}>
      <div className="hdr-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="container hdr-in">
        <a href="#top" className="logo" aria-label="ТУШЬ — наверх"
           onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <LogoSvg />
          <span className="logo-txt">ТУШЬ<small>tattoo studio</small></span>
        </a>
        <nav className="hdr-nav" aria-label="Основная навигация">
          {NAV.map(n => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''} onClick={e => go(e, n.id)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hdr-right">
          <a className="hdr-phone" href={CONTACTS.phoneHref}>
            <Icon name="phone" size={15} /><span>{CONTACTS.phone}</span>
          </a>
          <button className="btn btn--primary btn--sm hdr-cta" onClick={onBook}>Записаться</button>
          <button className={`burger ${open ? 'burger--x' : ''}`} aria-expanded={open}
                  aria-label={open ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setOpen(o => !o)}>
            <span/><span/><span/>
          </button>
        </div>
      </div>
      {open && (
        <div className="mnav">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} style={{ animationDelay: `${60 + i * 45}ms` }}
               onClick={e => { e.preventDefault(); setOpen(false); setTimeout(() => scrollToId(n.id), 60) }}>
              {n.label}<Icon name="right" size={18} />
            </a>
          ))}
          <button className="btn btn--primary btn--lg" style={{ animationDelay: '360ms' }}
                  onClick={() => { setOpen(false); setTimeout(onBook, 60) }}>
            Записаться на сеанс
          </button>
          <div className="mnav-meta">{CONTACTS.addr}<br/>{CONTACTS.hours}</div>
        </div>
      )}
    </header>
  )
}