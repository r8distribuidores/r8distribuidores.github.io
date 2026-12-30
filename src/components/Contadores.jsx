import { useEffect, useRef, useState } from 'react'
import { contadores } from '../data.js'

// Un número que sube de 0 a su valor cuando aparece en pantalla
function Numero({ valor, activo }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!activo) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(valor); return }
    let raf, t0
    const paso = (t) => {
      t0 ??= t
      const k = Math.min(1, (t - t0) / 1400)
      setN(Math.round(valor * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [activo, valor])
  return n.toLocaleString('es-PE')
}

// Franja de contadores (se edita en data.js → contadores)
export default function Contadores() {
  const ref = useRef(null)
  const [activo, setActivo] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setActivo(true), io.disconnect()), { threshold: 0.4 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <section className="stats" ref={ref} aria-label="R8 en números">
      <div className="w stats-in">
        {contadores.map((c) => (
          <div key={c.texto} className="stat">
            <strong>
              <Numero valor={c.valor} activo={activo} />
              {c.sufijo || ''}{c.mas ? '+' : ''}
            </strong>
            <span>{c.texto}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
