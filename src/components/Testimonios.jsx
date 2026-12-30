import { testimonios } from '../data.js'

// Opiniones de clientes (se editan en data.js → testimonios). Si no hay, no se muestra.
export default function Testimonios() {
  if (!testimonios.length) return null
  return (
    <section id="testimonios" className="sec">
      <div className="w">
        <div className="head"><h2>Lo que dicen nuestros clientes</h2></div>
        <ul className="testi">
          {testimonios.map((t, i) => (
            <li key={i}>
              <span className="testi-q" aria-hidden="true">“</span>
              <p>{t.texto}</p>
              <strong>{t.nombre}</strong>
              {t.lugar && <small>{t.lugar}</small>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
