import { useEffect, useMemo, useRef, useState } from 'react'
import { items, categories } from '../inventory.js'
import { waLink } from '../data.js'

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const CANT = ['100 g', '500 g', '1 kg', '5 kg', '10 kg o más']

// Asistente de pedido: una burbuja que hace 3 preguntas y arma el mensaje de WhatsApp.
// Reemplaza al botón verde de WhatsApp.
export default function Asistente() {
  const [abierto, setAbierto] = useState(false)
  const [paso, setPaso] = useState(0)
  const [cat, setCat] = useState('')
  const [texto, setTexto] = useState('')
  const [prods, setProds] = useState([])
  const [cant, setCant] = useState('')
  const chat = useRef(null)

  // Baja el chat al último mensaje en cada paso
  useEffect(() => {
    const el = chat.current
    if (el) requestAnimationFrame(() => el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }))
  }, [paso, abierto])

  const sugeridos = useMemo(() => {
    const t = norm(texto.trim())
    const base = items.filter(([, , c]) => !cat || c === cat)
    return (t ? base.filter(([code, name]) => norm(name + ' ' + code).includes(t)) : base).slice(0, 6)
  }, [texto, cat])

  const reiniciar = () => { setPaso(0); setCat(''); setTexto(''); setProds([]); setCant('') }
  const elegir = (n) => setProds((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]))
  const mensaje = `Hola R8 Distribuidores, quiero cotizar: ${prods.join(', ') || texto || 'productos'}${cant ? ` (cantidad aprox.: ${cant})` : ''}.`

  return (
    <>
      {abierto && (
        <div className="asis" role="dialog" aria-label="Asistente de pedido">
          <div className="asis-top">
            <span className="asis-av" aria-hidden="true">R8</span>
            <span><strong>Asistente R8</strong><small><i /> En línea · te ayudo a cotizar</small></span>
            <button className="asis-x" onClick={() => setAbierto(false)} aria-label="Cerrar asistente">×</button>
          </div>

          <div className="asis-chat" ref={chat}>
            <p className="asis-msg">¡Hola! 👋 ¿Qué tipo de producto buscas?</p>
            {paso === 0 && (
              <div className="asis-chips">
                {categories.map((c) => (
                  <button key={c.name} onClick={() => { setCat(c.name); setPaso(1) }}>{c.name}</button>
                ))}
                <button className="alt" onClick={() => { setCat(''); setPaso(1) }}>No sé, buscar por nombre</button>
              </div>
            )}

            {paso >= 1 && (
              <>
                <p className="asis-yo">{cat || 'Buscar por nombre'}</p>
                <p className="asis-msg">Perfecto. Escribe o elige los productos que necesitas:</p>
                {paso === 1 && (
                  <>
                    <input className="asis-in" autoFocus value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ej.: glicerina, ácido, DEET…" />
                    <div className="asis-list">
                      {sugeridos.map(([code, name]) => (
                        <button key={code} className={prods.includes(name) ? 'on' : ''} onClick={() => elegir(name)}>
                          <span>{prods.includes(name) ? '✓' : '+'}</span>{name}
                        </button>
                      ))}
                      {!sugeridos.length && <small>No lo encontré, pero igual puedes pedirlo: lo consultamos.</small>}
                    </div>
                    <button className="asis-sig" disabled={!prods.length && !texto.trim()} onClick={() => setPaso(2)}>
                      Continuar {prods.length ? `(${prods.length})` : ''} →
                    </button>
                  </>
                )}
              </>
            )}

            {paso >= 2 && (
              <>
                <p className="asis-yo">{prods.join(', ') || texto}</p>
                <p className="asis-msg">¿Qué cantidad aproximada?</p>
                {paso === 2 && (
                  <div className="asis-chips">
                    {CANT.map((c) => <button key={c} onClick={() => { setCant(c); setPaso(3) }}>{c}</button>)}
                  </div>
                )}
              </>
            )}

            {paso === 3 && (
              <>
                <p className="asis-yo">{cant}</p>
                <p className="asis-msg">¡Listo! Te paso con una asesora por WhatsApp con tu pedido ya escrito. 👇</p>
                <a className="asis-wa" href={waLink(mensaje)} target="_blank" rel="noopener">Enviar mi pedido por WhatsApp</a>
                <button className="asis-otra" onClick={reiniciar}>Empezar de nuevo</button>
              </>
            )}
          </div>
        </div>
      )}

      <button className={`asis-btn ${abierto ? 'on' : ''}`} onClick={() => setAbierto((a) => !a)} aria-expanded={abierto}>
        {abierto ? '×' : (
          <>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z" /></svg>
            <span>¿Te ayudo a cotizar?</span>
          </>
        )}
      </button>
    </>
  )
}
