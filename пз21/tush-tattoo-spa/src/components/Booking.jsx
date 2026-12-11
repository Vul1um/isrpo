import { useState } from 'react'
import { CONTACTS, STYLES } from '../data.js'
import Reveal from './Reveal.jsx'
import SecHead from './SecHead.jsx'
import Icon from './icon.jsx'

const EMPTY = { name: '', phone: '', styleId: '', comment: '' }

export default function Booking() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = k => e => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    setErrors(er => ({ ...er, [k]: undefined }))
  }

  const submit = e => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Как к вам обращаться?'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 11) er.phone = 'Введите номер полностью'
    setErrors(er)
    if (Object.keys(er).length === 0) setSent(true)
  }

  const reset = () => { setForm(EMPTY); setErrors({}); setSent(false) }

  return (
    <section id="booking" className="section">
      <div className="container">
        <SecHead num="07" over="ЗАПИСЬ" title="Займите своё кресло"
          lead="Оставьте заявку — перезвоним в течение часа, ответим на вопросы и подберём удобное время. Консультация бесплатная."/>
        <div className="book-grid">
          <Reveal className="book-info">
            <div className="bi-row"><Icon name="pin" size={17}/><div><strong>{CONTACTS.addr}</strong><span>{CONTACTS.metro}</span></div></div>
            <div className="bi-row"><Icon name="clock" size={17}/><div><strong>{CONTACTS.hours}</strong><span>консультации — весь день</span></div></div>
            <div className="bi-row"><Icon name="phone" size={17}/><div><a href={CONTACTS.phoneHref}><strong>{CONTACTS.phone}</strong></a><span>звоните и пишите в мессенджеры</span></div></div>
            <h4 className="bi-title">В день сеанса</h4>
            <ul className="bi-list">
              <li><Icon name="check" size={14}/>Паспорт — работаем строго 18+</li>
              <li><Icon name="check" size={14}/>Плотный перекус за 3–4 часа и вода с собой</li>
              <li><Icon name="check" size={14}/>Одежда с удобным доступом к зоне</li>
              <li><Icon name="shield" size={14}/>Без алкоголя за 24 часа — это про заживление</li>
            </ul>
            <a className="btn btn--ghost btn--sm" href={CONTACTS.tg} target="_blank" rel="noopener noreferrer">
              <Icon name="tg" size={15}/> Задать вопрос в Telegram
            </a>
          </Reveal>
          <Reveal delay={100} className="book-form-card">
            {sent ? (
              <div className="book-done">
                <span className="done-stamp"><Icon name="check" size={30}/></span>
                <h3>Заявка отправлена!</h3>
                <p>Спасибо, {form.name.trim()}! Перезвоним на {form.phone} в течение часа и подберём время сеанса.</p>
                <p className="book-note">Пока ждёте звонка — посмотрите отзывы и памятку по уходу в вопросах выше.</p>
                <button className="btn btn--ghost" onClick={reset}>Новая заявка</button>
              </div>
            ) : (
              <form className="book-form" onSubmit={submit} noValidate>
                <div className="form-grid">
                  <div className="frow">
                    <label htmlFor="bk-name">Имя</label>
                    <input id="bk-name" className={`field ${errors.name ? 'field--err' : ''}`} value={form.name}
                           onChange={set('name')} placeholder="Как к вам обращаться" autoComplete="name"/>
                    {errors.name && <small className="field-err">{errors.name}</small>}
                  </div>
                  <div className="frow">
                    <label htmlFor="bk-phone">Телефон</label>
                    <input id="bk-phone" className={`field ${errors.phone ? 'field--err' : ''}`} value={form.phone}
                           onChange={set('phone')} placeholder="+7 900 000-00-00" inputMode="tel" autoComplete="tel"/>
                    {errors.phone && <small className="field-err">{errors.phone}</small>}
                  </div>
                  <div className="frow frow--full">
                    <label htmlFor="bk-style">Стиль</label>
                    <select id="bk-style" className="field" value={form.styleId} onChange={set('styleId')}>
                      <option value="">Пока не выбрал</option>
                      {STYLES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="frow frow--full">
                    <label htmlFor="bk-comment">Идея и пожелания</label>
                    <textarea id="bk-comment" className="field" rows="4" value={form.comment} onChange={set('comment')}
                              placeholder="Опишите идею, зону, референсы… (необязательно)"/>
                  </div>
                </div>
                <button className="btn btn--primary btn--lg btn--block" type="submit">
                  Отправить заявку <Icon name="right" size={16}/>
                </button>
                <p className="form-note">Отправляя заявку, вы подтверждаете, что вам исполнилось 18 лет.</p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}