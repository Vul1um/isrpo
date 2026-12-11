export default function Icon({ name, size = 18, className = '' }) {
  const p = {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round',
    strokeLinejoin: 'round', className, 'aria-hidden': true
  }
  switch (name) {
    case 'star': return <svg {...p} fill="currentColor" stroke="none"><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17l-5.7 3 1.2-6.3L2.8 9.3l6.4-.8z"/></svg>
    case 'phone': return <svg {...p}><path d="M6.6 3.2c.5-.5 1.3-.4 1.7.2l1.9 2.7c.4.5.3 1.2-.1 1.7l-1 1c-.3.3-.4.8-.1 1.2a12.6 12.6 0 0 0 5 5c.4.2.9.2 1.2-.1l1-1c.5-.4 1.2-.5 1.7-.1l2.7 1.9c.6.4.7 1.2.2 1.7l-1.2 1.2c-.9.9-2.2 1.3-3.4.8-2.5-1-4.9-2.6-7-4.7s-3.7-4.5-4.7-7c-.5-1.2-.1-2.5.8-3.4z"/></svg>
    case 'pin': return <svg {...p}><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>
    case 'clock': return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>
    case 'check': return <svg {...p} strokeWidth={2.4}><path d="M4.5 12.5l5 5L19.5 7"/></svg>
    case 'x': return <svg {...p} strokeWidth={2.2}><path d="M6 6l12 12M18 6L6 18"/></svg>
    case 'plus': return <svg {...p} strokeWidth={2.2}><path d="M12 5v14M5 12h14"/></svg>
    case 'left': return <svg {...p} strokeWidth={2.2}><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>
    case 'right': return <svg {...p} strokeWidth={2.2}><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>
    case 'up': return <svg {...p} strokeWidth={2.2}><path d="M5.5 14.5L12 8l6.5 6.5"/></svg>
    case 'spark': return <svg {...p} fill="currentColor" stroke="none"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>
    case 'shield': return <svg {...p}><path d="M12 3l7 2.8v5.4c0 4.6-3 8.1-7 9.8-4-1.7-7-5.2-7-9.8V5.8z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/></svg>
    case 'tg': return <svg {...p} fill="currentColor" stroke="none"><path d="M21.6 3.4L2.9 10.6c-1 .4-1 1.8.1 2.1l4.6 1.4 1.8 5.6c.3 1 1.6 1.2 2.2.4l2.5-3 4.7 3.4c.8.6 2 .1 2.2-.9l2.6-14.5c.2-1.1-.9-2-2-1.7zM8.2 13.9l9.4-6.5-7.4 7.6-.3 3z"/></svg>
    case 'vk': return <svg {...p} fill="currentColor" stroke="none"><path d="M12.8 17.5c-5.4 0-8.6-3.8-8.7-10h2.7c.1 4.6 2.2 6.5 3.8 6.9V7.5h2.6v3.9c1.6-.2 3.2-2 3.8-3.9h2.6c-.4 2.3-2.1 4.1-3.3 4.9 1.2.6 3.1 2.2 3.9 5.1h-2.9c-.6-1.9-2.1-3.4-4.1-3.6v3.6z"/></svg>
    default: return null
  }
}