import { useState } from 'react'
import { FAQ, CONTACTS } from '../data.js'
import Reveal from './Reveal.jsx'
import SecHead from './SecHead.jsx'
import Icon from './icon.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section">
      <div className="container">
        <SecHead num="06" over="БЕЗ МИФОВ" title="Частые вопросы"/>
        <div className="faq-grid">
          <Reveal className="faq-aside">
            <h3>Остались вопросы?</h3>
            <p>Напишите нам в Telegram — отвечаем в течение 15 минут в рабочее время. Можно сразу с фото и идеей.</p>
            <a className="btn btn--ghost" href={CONTACTS.tg} target="_blank" rel="noopener noreferrer">
              <Icon name="tg" size={16}/> Написать в Telegram
            </a>
          </Reveal>
          <Reveal delay={100}>
            <div className="faq-list">
              {FAQ.map((f, i) => (
                <div className={`faq-item ${open === i ? 'open' : ''}`} key={f.q}>
                  <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span>{f.q}</span>
                    <span className="faq-ico"><Icon name="plus" size={14}/></span>
                  </button>
                  <div className="faq-a"><div className="faq-a-in"><p>{f.a}</p></div></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}