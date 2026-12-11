import { useCallback, useEffect, useRef, useState } from 'react'
import { SKETCHES, STYLES, styleName } from '../data.js'
import { rub, scrollToId } from '../utils.js'
import FlashArt from './FlashArt.jsx'
import Reveal from './Reveal.jsx'
import SecHead from './SecHead.jsx'
import Icon from './icon.jsx'

function Lightbox({ sketch, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      if (prevFocus && prevFocus.focus) prevFocus.focus()
    }
  }, [onClose])
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={`Эскиз ${sketch.title}`}
         onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="lb-box">
        <button className="lb-x" ref={closeRef} onClick={onClose} aria-label="Закрыть"><Icon name="x" size={16}/></button>
        <div className="lb-art"><FlashArt id={sketch.num}/></div>
        <div className="lb-info">
          <span className="flash-num">№ {sketch.num} · {styleName(sketch.style)}</span>
          <h3>{sketch.title}</h3>
          <p className="lb-story">{sketch.story}</p>
          <dl className="lb-specs">
            <div><dt>Размер</dt><dd>≈ {sketch.size} см</dd></div>
            <div><dt>Время</dt><dd>{sketch.hours} ч</dd></div>
            <div><dt>Сеансы</dt><dd>{sketch.hours > 3.5 ? '2' : '1'}</dd></div>
            <div><dt>Стиль</dt><dd>{styleName(sketch.style)}</dd></div>
          </dl>
          <div className="lb-price">{rub(sketch.price)}<small>под ключ, с заживляющей плёнкой</small></div>
          <button className="btn btn--primary btn--lg btn--block"
                  onClick={() => { onClose(); scrollToId('booking') }}>
            Записаться на сеанс
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [openNum, setOpenNum] = useState(null)
  const close = useCallback(() => setOpenNum(null), [])
  const filtered = filter === 'all' ? SKETCHES : SKETCHES.filter(s => s.style === filter)
  const open = SKETCHES.find(s => s.num === openNum)
  const count = id => id === 'all' ? SKETCHES.length : SKETCHES.filter(s => s.style === id).length

  return (
    <section id="flash" className="section">
      <div className="container">
        <SecHead num="02" over="СТЕНА ЭСКИЗОВ" title="Свободные эскизы"
          lead="Каждый эскиз существует в единственном экземпляре и набивается один раз. Выберите стиль — или закажите свой."/>
        <Reveal className="flash-filters">
          <button className={`fchip ${filter === 'all' ? 'on' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            Все <i>{count('all')}</i>
          </button>
          {STYLES.map(s => (
            <button key={s.id} className={`fchip ${filter === s.id ? 'on' : ''}`} aria-pressed={filter === s.id} onClick={() => setFilter(s.id)}>
              {s.name} <i>{count(s.id)}</i>
            </button>
          ))}
        </Reveal>
        <div className="flash-grid">
          {filtered.map((s, i) => (
            <Reveal key={s.num} delay={i * 50} className="flash-cell">
              <article className="flash-card">
                <button className="flash-art" onClick={() => setOpenNum(s.num)} aria-label={`Открыть эскиз «${s.title}» крупно`}>
                  <FlashArt id={s.num}/>
                </button>
                <div className="flash-meta">
                  <div className="flash-row">
                    <span className="flash-num">№ {s.num}</span>
                    <span className="flash-style">{styleName(s.style)}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <div className="flash-row flash-row--sub">
                    <span>≈ {s.size} см · {s.hours} ч</span>
                    <strong>{rub(s.price)}</strong>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="flash-custom">
          <Icon name="spark" size={26}/>
          <div>
            <h3>Не нашли своё?</h3>
            <p>Нарисуем индивидуальный эскиз под вашу историю — бесплатно при записи на сеанс.</p>
          </div>
          <button className="btn btn--ghost" onClick={() => scrollToId('booking')}>Заказать эскиз</button>
        </Reveal>
      </div>
      {open && <Lightbox sketch={open} onClose={close}/>}
    </section>
  )
}