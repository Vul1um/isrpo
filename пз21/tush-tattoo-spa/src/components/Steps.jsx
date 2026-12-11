import { STEPS } from '../data.js'
import Reveal from './Reveal.jsx'
import SecHead from './SecHead.jsx'
import Icon from './icon.jsx'

export default function Steps() {
  return (
    <section id="steps" className="section section--tight">
      <div className="container">
        <SecHead num="04" over="КАК ЭТО ПРОИСХОДИТ" title="От идеи до заживления"/>
        <ol className="process-grid">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 90}>
              <span className="step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <span className="step-time"><Icon name="clock" size={13}/>{s.time}</span>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}