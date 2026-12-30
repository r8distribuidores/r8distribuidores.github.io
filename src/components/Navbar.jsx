import { useEffect, useState } from 'react'

// Barra superior. Los enlaces solo aparecen al tocar el botón "Menú".
export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  // Cierra el menú con la tecla Esc
  useEffect(() => {
    if (!abierto) return
    const esc = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [abierto])

  return (
    <nav className="nav">
      <div className="w">
        <a className="logo" href="#inicio" aria-label="R8 Distribuidores, inicio">
          <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="" height="56" />
          <span className="nm">R8 Distribuidores</span>
        </a>
        <div className="nav-der">
          <button className={`menu-btn ${abierto ? 'on' : ''}`} onClick={() => setAbierto(!abierto)}
            aria-label="Menú" aria-expanded={abierto} aria-controls="menu-r8">
            <span className="menu-ico" aria-hidden="true"><i /><i /><i /></span>
            <span className="menu-txt">Menú</span>
          </button>
          <a className="btn solid small" href="#cotizacion">Cotizar</a>
        </div>
      </div>
      {abierto && <div className="menu-fondo" onClick={cerrar} />}
      <div id="menu-r8" className={`menu ${abierto ? 'on' : ''}`} hidden={!abierto}>
        <a href="#catalogo" onClick={cerrar}>Catálogo</a>
        <a href="#pedir" onClick={cerrar}>Cómo pedir</a>
        <a href="#nosotros" onClick={cerrar}>Nosotros</a>
        <a href="#quienes-somos" onClick={cerrar}>Misión</a>
        <a href="#preguntas" onClick={cerrar}>Preguntas</a>
      </div>
    </nav>
  )
}
