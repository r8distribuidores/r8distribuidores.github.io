import { useState } from 'react'
import { preguntas, waLink } from '../data.js'

// Preguntas frecuentes que se abren al tocarlas (se editan en data.js → preguntas)
export default function Preguntas() {
  const [abierta, setAbierta] = useState(0)
  return (
    <section id="preguntas" className="sec">
      <div className="w faq-grid">
        <div className="head">
          <h2>Preguntas frecuentes</h2>
          <p>Lo que más nos consultan. ¿Tienes otra duda?</p>
          <a className="btn solid" href={waLink('Hola, tengo una consulta')} target="_blank" rel="noopener">Pregúntanos por WhatsApp</a>
        </div>
        <ul className="faq">
          {preguntas.map((q, i) => {
            const on = abierta === i
            return (
              <li key={q.p} className={on ? 'on' : ''}>
                <button onClick={() => setAbierta(on ? -1 : i)} aria-expanded={on}>
                  {q.p}
                  <span className="faq-ic" aria-hidden="true" />
                </button>
                <div className="faq-r" hidden={!on}><p>{q.r}</p></div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
