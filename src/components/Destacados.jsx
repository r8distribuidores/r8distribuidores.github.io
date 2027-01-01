import { useEffect, useState } from 'react'
import { fichas } from '../fichas.js'
import { items } from '../inventory.js'
import { waLink } from '../data.js'
import Envase from './Envase.jsx'

const BASE = import.meta.env.BASE_URL
const nombre = (code) => items.find((i) => i[0] === code)?.[1] || fichas[code]?.titulo
const GRUPOS = [
  { id: 'rostro', label: 'Cuidado del rostro' },
  { id: 'repelentes', label: 'Repelentes' },
]

// Abre la ficha de un producto desde cualquier parte de la página
export const abrirFicha = (code) => window.dispatchEvent(new CustomEvent('r8:ficha', { detail: code }))

// Sección "Productos destacados": tarjetas con imagen; al tocar se abre la ficha
export default function Destacados() {
  const [g, setG] = useState('rostro')
  const lista = Object.entries(fichas).filter(([, f]) => f.grupo === g)
  return (
    <section className="dest" id="destacados">
      <div className="w">
        <div className="dest-h">
          <span className="eyebrow">Destacados</span>
          <h2>Conoce nuestros insumos</h2>
          <p>Toca un producto para ver para qué sirve y cómo se usa.</p>
          <div className="dest-tabs" role="tablist">
            {GRUPOS.map((x) => (
              <button key={x.id} role="tab" aria-selected={g === x.id} className={g === x.id ? 'on' : ''} onClick={() => setG(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <div className="dest-grid">
          {lista.map(([code, f]) => (
            <button key={code} className="dest-card" onClick={() => abrirFicha(code)}>
              <img src={`${BASE}${f.imagenes[0]}`} alt={f.titulo} loading="lazy" />
              <span>{f.titulo}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

// Ventana con la ficha del producto: imágenes, explicación y aplicaciones
export function Ficha({ sel, setSel }) {
  const [code, setCode] = useState(null)
  const [img, setImg] = useState(0)
  useEffect(() => {
    const on = (e) => { setCode(e.detail); setImg(0) }
    window.addEventListener('r8:ficha', on)
    return () => window.removeEventListener('r8:ficha', on)
  }, [])
  useEffect(() => {
    if (!code) return
    const esc = (e) => e.key === 'Escape' && setCode(null)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [code])
  if (!code) return null
  const item = items.find((i) => i[0] === code)
  const n = item ? item[1] : fichas[code]?.titulo
  const f = fichas[code] || {
    titulo: n,
    resumen: item && item[2] === 'Material médico'
      ? 'Material para consultorios y clínicas. Escríbenos y te enviamos precio y disponibilidad.'
      : `Insumo de calidad para preparados magistrales, cosmética y laboratorio (${item ? item[2].toLowerCase() : 'insumos'}). Pídenos la ficha técnica, presentaciones y precio por WhatsApp.`,
    aplicaciones: null,
    imagenes: [],
  }
  const agregado = sel.includes(n)
  return (
    <div className="ficha-fondo" onClick={() => setCode(null)}>
      <div className="ficha" role="dialog" aria-modal="true" aria-label={f.titulo} onClick={(e) => e.stopPropagation()}>
        <button className="ficha-x" onClick={() => setCode(null)} aria-label="Cerrar">×</button>
        <div className="ficha-img">
          {f.imagenes.length ? <img src={`${BASE}${f.imagenes[img]}`} alt={f.titulo} />
            : item && item[2] === 'Material médico' ? <img src={`${BASE}productos/${code}.jpg`} alt={f.titulo} />
            : <Envase code={code} name={n} className="ficha-env" />}
          {f.imagenes.length > 1 && (
            <div className="ficha-mini">
              {f.imagenes.map((src, i) => (
                <button key={src} className={i === img ? 'on' : ''} onClick={() => setImg(i)} aria-label={`Imagen ${i + 1}`}>
                  <img src={`${BASE}${src}`} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="ficha-txt">
          <small>{code}</small>
          <h3>{f.titulo}</h3>
          <p>{f.resumen}</p>
          {f.aplicaciones && <><h4>Principales aplicaciones</h4>
          <ul>{f.aplicaciones.map((a) => <li key={a}>{a}</li>)}</ul></>}
          <div className="ficha-acc">
            <button className={`btn ${agregado ? 'sec' : 'solid'}`}
              onClick={() => setSel((s) => (agregado ? s.filter((x) => x !== n) : [...s, n]))}>
              {agregado ? '✓ En tu cotización' : 'Agregar a mi cotización'}
            </button>
            <a className="btn ficha-wa" href={waLink(`Hola R8, quiero cotizar ${f.titulo} (${code}).`)} target="_blank" rel="noopener">
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
