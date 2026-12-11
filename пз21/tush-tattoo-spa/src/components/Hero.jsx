import { useId } from 'react'
import FlashArt from './FlashArt.jsx'
import Reveal from './Reveal.jsx'
import Icon from './icon.jsx'
import { rub } from '../utils.js'

function StampRing() {
  const uid = useId()
  return (
    <svg viewBox="0 0 120 120" className="stamp-svg" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="rgba(10,8,16,.65)" stroke="rgba(239,230,214,.15)" strokeDasharray="3 5"/>
      <path id={uid} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" fill="none"/>
      <text fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="11" letterSpacing="2.2" fill="#F5A83C">
        <textPath href={`#${uid}`}>СТЕРИЛЬНО · ОДНОРАЗОВО · 18+ ·</textPath>
      </text>
      <path d="M60 44 C60 44 50 58 50 65 a10 10 0 0 0 20 0 C70 58 60 44 60 44Z" fill="#FF3B4E"/>
    </svg>
  )
}

export default function Hero({ onBook, onFlash }) {
  return (
    <section id="top" className="hero">
      <div className="container hero-in">
        <div className="hero-copy">
          <Reveal>
            <div className="hero-chips">
              <span className="chip chip--gold"><Icon name="spark" size={11}/>Студия художественной татуировки</span>
              <span className="chip">СПб · с 2016</span>
              <span className="chip chip--red">18+</span>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <h1>ТВОЯ ИСТОРИЯ —<br/><span className="grad-txt">НАШИ ЧЕРНИЛА</span></h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="hero-lead">
              Авторские эскизы, стерильность как в операционной и мастера, которым доверяют кожу
              уже десять лет. Перекрыаем старое, рисуем вечное.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="hero-cta">
              <button className="btn btn--primary btn--lg" onClick={onBook}>
                Записаться на сеанс <Icon name="right" size={16}/>
              </button>
              <button className="btn btn--ghost btn--lg" onClick={onFlash}>Смотреть эскизы</button>
            </div>
          </Reveal>
          <Reveal delay={340}>
            <dl className="hero-stats">
              <div><dt>10 лет</dt><dd>студии на Рубинштейна</dd></div>
              <div><dt>4 800+</dt><dd>заживших работ</dd></div>
              <div><dt>4.9 <Icon name="star" size={15}/></dt><dd>217 отзывов</dd></div>
              <div><dt>100%</dt><dd>одноразовые иглы</dd></div>
            </dl>
          </Reveal>
        </div>
        <Reveal delay={200} className="hero-art">
          <div className="hero-glow" aria-hidden="true"/>
          <figure className="sheet sheet--tilt">
            <span className="tape tape--tl" aria-hidden="true"/><span className="tape tape--br" aria-hidden="true"/>
            <FlashArt id="014"/>
            <figcaption><span>№ 014 · Змея и кинжал</span><strong>{rub(6500)}</strong></figcaption>
          </figure>
          <div className="stamp-ring"><StampRing/></div>
          <span className="hand-note">этот эскиз ещё свободен!</span>
          <div className="hero-float"><span className="pulse-dot"/>Сегодня открыты до 22:00</div>
        </Reveal>
      </div>
      <button className="scroll-cue" onClick={onFlash} aria-label="Листайте к эскизам"><span/></button>
    </section>
  )
}