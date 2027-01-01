import { useEffect, useState } from 'react'
import { alerta, waLink } from '../data.js'
import { abrirFicha } from './Destacados.jsx'

// Aviso de nuevo ingreso en el centro de la pantalla al entrar a la página.
// El cliente marca lo que necesita y pide su cotización por WhatsApp.
// Todo se edita en data.js → alerta. Sale una vez por visita.
export default function Alerta() {
  const [abierta, setAbierta] = useState(false)
  // Aviso pequeño abajo a la izquierda; la ventana completa se abre solo si el cliente lo toca
  const [mini, setMini] = useState(false)
  const [marcados, setMarcados] = useState(alerta.nuevos || alerta.productos)
  const [nombre, setNombre] = useState('')

  useEffect(() => {
    // Se muestra cada vez que alguien abre la página (se cierra con la X o "Ahora no")
    if (!alerta.activa) return
    let visto = false
    try { visto = sessionStorage.getItem('r8-aviso-cerrado') === '1' } catch (_) {}
    if (visto) return
    const t = setTimeout(() => setMini(true), 1200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!abierta) return
    const onKey = (e) => e.key === 'Escape' && !document.querySelector('.ficha-fondo') && cerrar()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [abierta])

  const cerrar = () => {
    setAbierta(false)
  }
  const abrir = () => {
    setAbierta(true)
    setMini(false)
  }
  const quitarMini = (e) => {
    e.stopPropagation()
    setMini(false)
    try { sessionStorage.setItem('r8-aviso-cerrado', '1') } catch (_) {}
  }
  const marcar = (n) => {
    const yaEsta = marcados.includes(n)
    setMarcados((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n]))
    // Al marcar un producto se muestra su ficha con la especificación
    if (!yaEsta && alerta.codigos?.[n]) abrirFicha(alerta.codigos[n])
  }
  const verCatalogo = () => {
    cerrar()
    window.dispatchEvent(new CustomEvent('r8:buscar', { detail: alerta.buscar }))
  }

  // Mensaje de WhatsApp con lo que el cliente eligió
  const mensaje =
    `Hola R8 Distribuidores${nombre.trim() ? `, soy ${nombre.trim()}` : ''}. ` +
    `Quiero cotizar insumos para repelentes: ${(marcados.length ? marcados : alerta.productos).join(' y ')}.`

  if (!abierta) {
    if (!mini) return null
    return (
      <div className="aviso-mini" role="button" tabIndex={0} onClick={abrir} onKeyDown={(e) => e.key === 'Enter' && abrir()} aria-label={`Nuevo ingreso: ${alerta.resaltado}. Ver detalles`}>
        <span className="aviso-mini-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M18 16v-5a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1l-2-2Z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
        </span>
        <span className="aviso-mini-txt"><small>Nuevo ingreso</small><strong>{alerta.resaltado}</strong></span>
        <span className="aviso-mini-ver">Ver</span>
        <button type="button" className="aviso-mini-x" onClick={quitarMini} aria-label="Cerrar aviso">×</button>
      </div>
    )
  }

  return (
    <div className="aviso-fondo" onClick={cerrar}>
      <div className="aviso" role="dialog" aria-modal="true" aria-labelledby="aviso-t" onClick={(e) => e.stopPropagation()}>
        <button className="aviso-x" onClick={cerrar} aria-label="Cerrar aviso">×</button>

        {/* Lado izquierdo: alerta con los colores de la página */}
        <div className="aviso-vis">
          <span className="aviso-campana" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M18 16v-5a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1l-2-2Z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
          </span>
          <strong className="aviso-alerta">¡Alerta!</strong>
          <span className="aviso-sub">Nuevo ingreso</span>
          <ul className="aviso-nombres">
            {(alerta.nuevos || alerta.productos).map((p) => <li key={p}>{p}</li>)}
          </ul>
          <ul className="aviso-ben">
            {alerta.beneficios.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>

        {/* Lado derecho: texto y pedido */}
        <div className="aviso-cont">
          <span className="aviso-tag"><i /> {alerta.etiqueta}</span>
          <h2 id="aviso-t">{alerta.titulo} <em>{alerta.resaltado}</em></h2>
          <p className="aviso-txt">{alerta.texto}</p>

          <p className="aviso-paso">1. ¿Qué necesitas?</p>
          <div className="aviso-ops">
            {alerta.productos.map((p) => {
              const on = marcados.includes(p)
              return (
                <button key={p} type="button" className={`aviso-op ${on ? 'on' : ''}`} onClick={() => marcar(p)} aria-pressed={on}>
                  <span className="aviso-chk" aria-hidden="true">{on ? '✓' : ''}</span>
                  <strong>{p}</strong>
                </button>
              )
            })}
          </div>

          <label className="aviso-nom">
            <span>2. Tu nombre o empresa <small>(opcional)</small></span>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej.: Farmacia San José" />
          </label>

          <a className="aviso-cta" href={waLink(mensaje)} target="_blank" rel="noopener" onClick={cerrar}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.2Z" /></svg>
            Recibir mi cotización por WhatsApp
          </a>
          <div className="aviso-pie">
            <button type="button" onClick={verCatalogo}>Ver en el catálogo</button>
            <span>·</span>
            <button type="button" onClick={cerrar}>Ahora no</button>
          </div>
        </div>
      </div>
    </div>
  )
}
