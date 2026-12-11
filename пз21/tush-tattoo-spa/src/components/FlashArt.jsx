import { useId } from 'react'

const INK = '#1A1420', PAPER = '#F7F1E3', RED = '#FF3B4E', REDD = '#C21F35',
  GOLD = '#F5A83C', BLUE = '#5EA8FF'

function Snake() {
  return (
    <>
      <circle cx="100" cy="24" r="7" fill={GOLD} stroke={INK} strokeWidth="3"/>
      <rect x="94" y="30" width="12" height="26" rx="3" fill={INK}/>
      <path d="M96 36h8M96 42h8M96 48h8" stroke={GOLD} strokeWidth="2"/>
      <rect x="72" y="56" width="56" height="10" rx="5" fill={GOLD} stroke={INK} strokeWidth="3"/>
      <path d="M92 66 L108 66 L104 138 L100 176 L96 138 Z" fill={PAPER} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M100 70 V150" stroke={INK} strokeWidth="2"/>
      <path d="M56 44 C120 52 140 76 104 92 C60 110 60 128 112 136 C156 142 150 164 96 168" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round"/>
      <path d="M56 44 C120 52 140 76 104 92 C60 110 60 128 112 136 C156 142 150 164 96 168" fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round"/>
      <path d="M96 168 L82 172" stroke={INK} strokeWidth="6" strokeLinecap="round"/>
      <ellipse cx="52" cy="42" rx="12" ry="9" fill={GOLD} stroke={INK} strokeWidth="3"/>
      <circle cx="49" cy="40" r="1.8" fill={INK}/>
      <path d="M40 44 L30 48 M30 48 L24 44 M30 48 L26 53" stroke={RED} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M150 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill={RED}/>
      <path d="M46 120 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill={INK}/>
      <circle cx="160" cy="100" r="3" fill={RED}/>
    </>
  )
}

function Swallow() {
  return (
    <>
      <path d="M78 112 L44 158 L64 142 L60 172 L88 126 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M70 132 L58 150 M76 128 L70 152" stroke={BLUE} strokeWidth="2.5"/>
      <path d="M62 104 C74 76 122 68 150 92 C158 100 156 110 146 116 C118 132 84 128 62 104 Z" fill={BLUE} stroke={INK} strokeWidth="3"/>
      <path d="M118 122 C130 118 142 112 146 104 C150 112 146 120 136 124 C128 127 122 126 118 122 Z" fill={RED} stroke={INK} strokeWidth="2.5"/>
      <path d="M92 92 C86 58 118 38 162 42 C140 58 128 74 116 94 C108 100 98 98 92 92 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M104 84 C112 66 128 54 148 48 M110 90 C120 74 134 62 152 54" stroke={BLUE} strokeWidth="2.5" fill="none"/>
      <circle cx="150" cy="94" r="13" fill={BLUE} stroke={INK} strokeWidth="3"/>
      <circle cx="153" cy="92" r="2.2" fill={INK}/>
      <path d="M162 96 L174 100 L162 104 Z" fill={GOLD} stroke={INK} strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M40 168 L160 168 L154 182 L46 182 Z" fill={PAPER} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M40 168 L30 174 L46 182 M160 168 L170 174 L154 182" fill={GOLD} stroke={INK} strokeWidth="2.5" strokeLinejoin="round"/>
      <text x="100" y="179" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" fontWeight="700" fill={REDD}>домой</text>
      <circle cx="36" cy="60" r="3" fill={RED}/>
      <path d="M170 130 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill={INK}/>
    </>
  )
}

function ThornHeart() {
  return (
    <>
      <path d="M100 30 v-12 M60 40 l-8 -9 M140 40 l8 -9 M36 70 l-11 -4 M164 70 l11 -4" stroke={REDD} strokeWidth="3" strokeLinecap="round"/>
      <path d="M100 164 C46 128 30 82 60 62 C80 49 98 62 100 78 C102 62 120 49 140 62 C170 82 154 128 100 164 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M62 78 C58 92 62 106 72 118" stroke={PAPER} strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M30 108 C70 88 130 128 172 96" stroke={INK} strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d="M30 108 C70 88 130 128 172 96" stroke={PAPER} strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path d="M58 97 l3 -11 7 9z M96 104 l2 -12 8 8z M138 110 l5 -10 6 9z M78 99 l-2 11 -8 -7z M118 112 l-1 11 -8 -7z" fill={PAPER} stroke={INK} strokeWidth="2" strokeLinejoin="round"/>
      <path d="M100 170 C100 170 93 180 93 185 a7 7 0 0 0 14 0 C107 180 100 170 100 170Z" fill={RED} stroke={INK} strokeWidth="2.5"/>
    </>
  )
}

function Eye() {
  return (
    <>
      <g stroke={REDD} strokeWidth="3" strokeLinecap="round">
        <path d="M100 22 v-10"/><path d="M74 28 l-6 -9"/><path d="M126 28 l6 -9"/>
        <path d="M52 44 l-9 -6"/><path d="M148 44 l9 -6"/>
      </g>
      <path d="M100 34 L166 150 L34 150 Z" fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round"/>
      <path d="M100 48 L154 142 L46 142 Z" fill="none" stroke={PAPER} strokeWidth="1.5" opacity=".35"/>
      <path d="M64 116 C80 96 120 96 136 116 C120 134 80 134 64 116 Z" fill={PAPER} stroke={INK} strokeWidth="3"/>
      <circle cx="100" cy="115" r="12" fill={GOLD} stroke={INK} strokeWidth="2.5"/>
      <circle cx="100" cy="115" r="5" fill={INK}/>
      <circle cx="104" cy="111" r="1.8" fill={PAPER}/>
      <path d="M46 162 h108" stroke={INK} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M100 168 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3z" fill={RED}/>
    </>
  )
}

function Moth() {
  const uid = useId()
  const dots = `url(#dots${uid})`
  return (
    <>
      <defs>
        <pattern id={`dots${uid}`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" fill={INK}/>
        </pattern>
      </defs>
      <path d="M96 96 C64 56 30 54 26 84 C23 108 60 120 94 110 Z" fill={dots} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M104 96 C136 56 170 54 174 84 C177 108 140 120 106 110 Z" fill={dots} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M94 114 C66 122 52 144 66 156 C80 166 94 148 97 128 Z" fill={dots} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M106 114 C134 122 148 144 134 156 C120 166 106 148 103 128 Z" fill={dots} stroke={INK} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M30 78 C34 70 42 66 50 66 M170 78 C166 70 158 66 150 66" stroke={RED} strokeWidth="3" fill="none" strokeLinecap="round"/>
      <circle cx="62" cy="146" r="6" fill={GOLD} stroke={INK} strokeWidth="2.5"/><circle cx="62" cy="146" r="2" fill={INK}/>
      <circle cx="138" cy="146" r="6" fill={GOLD} stroke={INK} strokeWidth="2.5"/><circle cx="138" cy="146" r="2" fill={INK}/>
      <ellipse cx="100" cy="112" rx="7" ry="26" fill={INK}/>
      <circle cx="100" cy="86" r="8" fill={INK}/>
      <circle cx="100" cy="98" r="4.5" fill={PAPER}/>
      <circle cx="98.4" cy="97" r="1" fill={INK}/><circle cx="101.6" cy="97" r="1" fill={INK}/>
      <path d="M98.5 100.5 h3" stroke={INK} strokeWidth="1"/>
      <path d="M96 80 C88 68 80 64 70 64 M104 80 C112 68 120 64 130 64" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M70 64 l-6 -3 M70 64 l-5 4 M130 64 l6 -3 M130 64 l5 4" stroke={INK} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="100" cy="40" r="2" fill={REDD}/><circle cx="76" cy="46" r="1.6" fill={REDD}/>
      <circle cx="124" cy="46" r="1.6" fill={REDD}/><circle cx="56" cy="56" r="1.4" fill={INK}/><circle cx="144" cy="56" r="1.4" fill={INK}/>
    </>
  )
}

function Mandala() {
  const uid = useId()
  const dots = `url(#md${uid})`
  return (
    <>
      <defs>
        <pattern id={`md${uid}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill={INK}/>
        </pattern>
      </defs>
      <circle cx="100" cy="100" r="78" fill="none" stroke={INK} strokeWidth="2.5" strokeDasharray="1 8" strokeLinecap="round"/>
      <circle cx="100" cy="100" r="64" fill="none" stroke={INK} strokeWidth="1.5"/>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45} 100 100)`}>
          <path d="M100 40 C110 54 110 66 100 76 C90 66 90 54 100 40 Z" fill={dots} stroke={INK} strokeWidth="2.5" strokeLinejoin="round"/>
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45 + 22.5} 100 100)`}>
          <path d="M100 78 C105 86 105 92 100 97 C95 92 95 86 100 78 Z" fill={INK}/>
        </g>
      ))}
      <circle cx="100" cy="100" r="22" fill="none" stroke={INK} strokeWidth="2.5"/>
      <circle cx="100" cy="100" r="7" fill={GOLD} stroke={INK} strokeWidth="2.5"/>
      <circle cx="100" cy="100" r="2.5" fill={INK}/>
      <circle cx="155" cy="45" r="3" fill={RED}/><circle cx="45" cy="45" r="3" fill={RED}/>
      <circle cx="45" cy="155" r="3" fill={RED}/><circle cx="155" cy="155" r="3" fill={RED}/>
    </>
  )
}

function Whale() {
  return (
    <>
      <circle cx="160" cy="46" r="12" fill="none" stroke={GOLD} strokeWidth="3"/><circle cx="160" cy="46" r="4" fill={GOLD}/>
      <path d="M36 116 C52 84 116 74 148 96 C158 103 158 114 146 119 C110 132 62 132 36 116 Z" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round"/>
      <path d="M148 96 C158 86 162 76 160 64 C170 72 174 84 170 96 C178 94 184 88 186 80 C188 94 180 104 168 108" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="58" cy="108" r="2.5" fill={INK}/>
      <path d="M40 118 C56 124 76 126 92 125" stroke={INK} strokeWidth="2" fill="none"/>
      <path d="M52 122 C60 128 70 131 80 132 M60 118 C68 126 80 130 92 130" stroke={INK} strokeWidth="1.6" fill="none" opacity=".6"/>
      <path d="M64 84 C60 74 62 66 68 60 M70 84 C72 74 78 68 86 66" stroke={BLUE} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <circle cx="68" cy="54" r="2" fill={BLUE}/><circle cx="88" cy="60" r="2" fill={BLUE}/>
      <path d="M24 150 C36 142 48 142 60 150 C72 158 84 158 96 150 C108 142 120 142 132 150 C144 158 156 158 168 150" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round"/>
      <path d="M36 166 C48 158 60 158 72 166 C84 174 96 174 108 166 C120 158 132 158 144 166" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round"/>
      <path d="M52 182 C64 174 76 174 88 182 C100 190 112 190 124 182" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" opacity=".7"/>
      <path d="M40 52 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill={RED}/>
      <circle cx="120" cy="48" r="2" fill={INK}/>
    </>
  )
}

function Mountains() {
  return (
    <>
      <circle cx="152" cy="50" r="13" fill="none" stroke={GOLD} strokeWidth="3"/>
      <circle cx="152" cy="50" r="4" fill={GOLD}/>
      <path d="M18 142 L58 82 L82 116 L106 60 L136 118 L158 92 L184 142" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M52 92 L58 82 L64 92 M100 72 L106 60 L112 72" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M46 54 c4 -5 9 -5 13 0 M64 46 c4 -5 9 -5 13 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round"/>
      <path d="M22 158 C34 152 46 152 58 158 C70 164 82 164 94 158 C106 152 118 152 130 158 C142 164 154 164 166 158" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M40 172 C52 166 64 166 76 172 C88 178 100 178 112 172 C124 166 136 166 148 172" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M60 184 C72 178 84 178 96 184 C108 190 120 190 132 184" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity=".6"/>
      <path d="M36 30 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill={RED}/>
      <circle cx="120" cy="36" r="2" fill={INK}/>
    </>
  )
}

const ART = {
  '014': Snake, '021': Swallow, '007': ThornHeart, '019': Eye,
  '033': Moth, '028': Mandala, '041': Whale, '036': Mountains
}

export default function FlashArt({ id, className = '' }) {
  const A = ART[id]
  if (!A) return null
  return (
    <svg viewBox="0 0 200 200" className={`flash-svg ${className}`} role="img" aria-label={`Тату-эскиз № ${id}`}>
      <A />
    </svg>
  )
}

export function StyleGlyph({ icon }) {
  const p = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  switch (icon) {
    case 'swallow': return <svg {...p}><path d="M4 13 C7 8 14 7 18 10 L21 11 L18 13 C14 16 8 16 4 13 Z"/><path d="M11 9 C11 5 15 3 19 4"/><path d="M8 14 L5 19 M10 14 L9 20"/></svg>
    case 'heart': return <svg {...p} fill="currentColor" stroke="none"><path d="M12 20 C5 15 3 9 7 6.5 C9.5 5 12 7 12 9 C12 7 14.5 5 17 6.5 C21 9 19 15 12 20 Z"/></svg>
    case 'moth': return <svg {...p}><path d="M12 8 C8 3 3 4 3 8 C3 12 8 13 12 11 C16 13 21 12 21 8 C21 4 16 3 12 8 Z"/><path d="M12 8 v9 M10 5 L8 2 M14 5 L16 2"/></svg>
    case 'wave': return <svg {...p}><path d="M2 10 C5 6 8 6 11 10 C14 14 17 14 20 10"/><path d="M4 16 C7 13 10 13 13 16 C16 19 19 19 21 16"/></svg>
    default: return null
  }
}