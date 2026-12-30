import { useEffect } from 'react'

// Hace aparecer con movimiento las secciones y tarjetas al bajar por la página
const QUE = '.sec .head, .mv-card, .mv-val li, .why-lead, .why-list li, .flow li, .faq li, .testi li, .acc-it, .stat'

export default function Animaciones() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    const marcar = () => document.querySelectorAll(QUE).forEach((el, i) => {
      if (el.dataset.anim) return
      el.dataset.anim = '1'
      el.style.setProperty('--d', `${(i % 4) * 70}ms`)
      el.classList.add('aparece')
      io.observe(el)
    })
    marcar()
    // Por si aparecen elementos nuevos (por ejemplo, al abrir una categoría)
    const mo = new MutationObserver(marcar)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
  return null
}
