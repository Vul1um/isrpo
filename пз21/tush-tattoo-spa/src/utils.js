export const rub = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽'

export const scrollToId = id => {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}