import { useState } from 'react'
import { REVIEWS } from '../data.js'
import FlashArt from './FlashArt.jsx'
import Reveal from './Reveal.jsx'
import SecHead from './SecHead.jsx'
import Icon from './icon.jsx'

export default function Reviews() {
  const [idx, setIdx] = useState(0)
  const n = REVIEWS.length
  return (
    <section id="reviews" className="section">
      <div className="container">
        <SecHead num="05" over="ОТЗЫВЫ" title="Кожа зажила — слова остались"
          lead="4.9 из 5 по 217 отзывам на Яндекс Картах и 2GIS. Публикуем без правок."/>
        <Reveal>
          <div className="rev-win">
            <div className="rev-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
              {REVIEWS.map((r, i) => (
                <article className="rev-slide" key={r.name} aria-hidden={i !== idx}>
                  <div className="rev-head">
                    <span className="rev-ava">{r.name[0]}</span>
                    <div><strong>{r.name}</strong><span>{r.style} · {r.date}</span></div>
                    <div className="rev-stars" aria-label={`${r.stars} из 5`}>
                      {[0, 1, 2, 3, 4].map(k => <Icon key={k} name="star" size={14} className={k < r.stars ? '' : 'star-dim'}/>)}
                    </div>
                  </div>
                  <p>«{r.text}»</p>
                  <div className="rev-sketch"><FlashArt id={r.sketch}/><span>эскиз № {r.sketch}</span></div>
                </article>
              ))}
            </div>
          </div>
          <div className="rev-ctrl">
            <button className="rev-nav" onClick={() => setIdx((idx - 1 + n) % n)} aria-label="Предыдущий отзыв"><Icon name="left"/></button>
            <div className="rev-dots">
              {REVIEWS.map((r, i) => (
                <button key={r.name} className={`rdot ${i === idx ? 'on' : ''}`} aria-label={`Отзыв ${i + 1}`} onClick={() => setIdx(i)}/>
              ))}
            </div>
            <button className="rev-nav" onClick={() => setIdx((idx + 1) % n)} aria-label="Следующий отзыв"><Icon name="right"/></button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}