import { useId } from 'react'
import { MASTERS } from '../data.js'
import Reveal from './Reveal.jsx'
import SecHead from './SecHead.jsx'
import Icon from './icon.jsx'

function Avatar({ m }) {
  const g = useId()
  const initials = m.name.split(' ').map(w => w[0]).join('')
  return (
    <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={m.hue[0]}/><stop offset="1" stopColor={m.hue[1]}/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill="#171221"/>
      <circle className="ava-ring" cx="60" cy="60" r="54" fill="none" stroke={`url(#${g})`} strokeWidth="3" strokeDasharray="4 7"/>
      <circle cx="60" cy="60" r="44" fill={`url(#${g})`} opacity=".16"/>
      <text x="60" y="66" textAnchor="middle" fontFamily="Unbounded, sans-serif" fontWeight="700" fontSize="26" fill="#EFE6D6">{initials}</text>
      <text x="60" y="86" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="9" letterSpacing="3" fill="#F5A83C">{m.alias}</text>
    </svg>
  )
}

export default function Masters() {
  return (
    <section id="masters" className="section">
      <div className="container">
        <SecHead num="03" over="КОМАНДА" title="Мастера, которым доверяют кожу"
          lead="Четыре характера, четыре почерка. Портфолио каждого — сотни заживших работ, а не свежих фото под плёнкой."/>
        <div className="masters-grid">
          {MASTERS.map((m, i) => (
            <Reveal key={m.id} delay={i * 70}>
              <article className="master-card">
                <div className="master-ava"><Avatar m={m}/></div>
                <h3>{m.name}</h3>
                <p className="master-role">{m.role}</p>
                <p className="master-bio">{m.bio}</p>
                <div className="master-stats">
                  <span><Icon name="star" size={13}/>{m.rating.toFixed(1)}</span>
                  <span>{m.exp} лет</span>
                  <span>{m.works}+ работ</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}