import { CONTACTS, NAV } from '../data.js'
import { scrollToId } from '../utils.js'
import Icon from './icon.jsx'

export default function Footer() {
  return (
    <footer id="contacts" className="footer">
      <span className="footer-word" aria-hidden="true">ТУШЬ</span>
      <div className="container">
        <div className="footer-grid">
          <div className="f-brand">
            <span className="logo-txt logo-txt--big">ТУШЬ<small>tattoo studio</small></span>
            <p>Студия художественной татуировки. Рисуем то, что останется с вами дольше, чем этот сайт открытым во вкладке.</p>
            <div className="f-soc">
              <a href={CONTACTS.tg} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Icon name="tg" size={18}/></a>
              <a href={CONTACTS.vk} target="_blank" rel="noopener noreferrer" aria-label="ВКонтакте"><Icon name="vk" size={18}/></a>
              <a href={CONTACTS.phoneHref} aria-label="Позвонить"><Icon name="phone" size={17}/></a>
              <span className="f-18">18+</span>
            </div>
          </div>
          <div className="f-col">
            <h4>Разделы</h4>
            {NAV.map(n => (
              <a key={n.id} href={`#${n.id}`} onClick={e => { e.preventDefault(); scrollToId(n.id) }}>{n.label}</a>
            ))}
          </div>
          <div className="f-col">
            <h4>Контакты</h4>
            <div className="f-row"><Icon name="pin" size={15}/><span>{CONTACTS.addr}<br/>{CONTACTS.metro}</span></div>
            <div className="f-row"><Icon name="clock" size={15}/><span>{CONTACTS.hours}</span></div>
            <div className="f-row"><Icon name="phone" size={15}/><a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Студия «ТУШЬ» · Санкт-Петербург</span>
          <span className="f-badge">SPA · React 18 + Vite · учебный проект</span>
        </div>
      </div>
    </footer>
  )
}