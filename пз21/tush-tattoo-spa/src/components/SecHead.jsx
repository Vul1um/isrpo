import Reveal from './Reveal.jsx'
import Icon from './icon.jsx'

export default function SecHead({ num, over, title, lead }) {
  return (
    <Reveal className="sec-head">
      <span className="sec-num" aria-hidden="true">{num}</span>
      <span className="sec-over"><Icon name="spark" size={12} />{over}</span>
      <h2>{title}</h2>
      {lead && <p className="sec-lead">{lead}</p>}
    </Reveal>
  )
}