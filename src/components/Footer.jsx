import { business } from '../data.js'
import ViewCounter from './ViewCounter.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="w foot">
        <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="" height="44" />
        <span>© {new Date().getFullYear()} {business.name} · RUC {business.ruc} · {business.direccion}. Todos los derechos reservados.</span>
        <a className="foot-acc" href={`${import.meta.env.BASE_URL}catalogo/`}>Catálogo completo en lista</a>
        {/* Acceso solo para el equipo R8 (pide usuario y contraseña) */}
        <span className="foot-acc-grupo">
          <a className="foot-acc" href={`${import.meta.env.BASE_URL}cotizador/`}>Acceso equipo: Cotizador</a>
          <span className="foot-acc" aria-hidden="true">·</span>
          <a className="foot-acc" href={`${import.meta.env.BASE_URL}etiquetas.html`}>Etiquetas</a>
        </span>
        <ViewCounter />
      </div>
    </footer>
  )
}
