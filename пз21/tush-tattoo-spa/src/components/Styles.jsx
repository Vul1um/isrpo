import { STYLES } from '../data.js'
import { StyleGlyph } from './FlashArt.jsx'
import { rub } from '../utils.js'
import Reveal from './Reveal.jsx'
import SecHead from './SecHead.jsx'

export default function Styles() {
  return (
    <section id="styles" className="section">
      <div className="container">
        <SecHead num="01" over="НАПРАВЛЕНИЯ" title="Четыре школы — один стандарт"
          lead="Каждый мастер работает в своих стилях и не берётся за чужое. Так контур остаётся жирным, а точка — ровной."/>
        <div className="styles-grid">
          {STYLES.map((s, i) => (
            <Reveal key={s.id} delay={i * 70}>
              <article className="style-card">
                <span className="style-ico"><StyleGlyph icon={s.icon}/></span>
                <span className="style-en">{s.en}</span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <span className="style-foot"><em>от {rub(s.from)}</em></span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}