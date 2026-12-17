import { useEffect } from 'react'

// Pote de R8 con el nombre del producto escrito en la etiqueta.
// La imagen base es public/productos/pote-r8.webp (etiqueta sin nombre).
// Los números de abajo marcan dónde está la etiqueta dentro de esa imagen.
const IMG = { w: 483, h: 700, cx: 242, top: 284, bottom: 612, half: 186 }

function lines(name) {
  const words = name.toUpperCase().split(' ')
  const out = ['']
  for (const w of words) {
    const cur = out[out.length - 1]
    if ((cur + ' ' + w).trim().length > 20 && cur) out.push(w)
    else out[out.length - 1] = (cur + ' ' + w).trim()
  }
  return out.slice(0, 3)
}

export function JarImage({ name, code, className = '' }) {
  const L = lines(name)
  const fs = L.length > 2 ? 22 : 27
  const H = IMG.bottom - IMG.top
  const y0 = IMG.top + H * 0.43 - ((L.length - 1) * fs * 1.15) / 2
  const maxW = IMG.half * 1.7
  return (
    <svg className={className} viewBox={`0 0 ${IMG.w} ${IMG.h}`} role="img" aria-label={`Pote R8 de ${name}`}>
      <image href={`${import.meta.env.BASE_URL}productos/pote-r8.webp`} width={IMG.w} height={IMG.h} />
      <g fontFamily="Arial, Helvetica, sans-serif" fill="#28282C" textAnchor="middle">
        {L.map((t, k) => (
          <text key={k} x={IMG.cx} y={y0 + k * fs * 1.15} fontSize={fs}
            {...(t.length * fs * 0.6 > maxW ? { textLength: maxW, lengthAdjust: 'spacingAndGlyphs' } : {})}>{t}</text>
        ))}
        <text x={IMG.cx} y={y0 + L.length * fs * 1.15 + 6} fontSize="20" fill="#C8302F" fontWeight="700">{code}</text>
      </g>
    </svg>
  )
}

// Aviso que aparece al agregar un producto: muestra su pote durante unos segundos
export default function ProductToast({ product, onClose }) {
  useEffect(() => {
    if (!product) return
    const t = setTimeout(onClose, 4500)
    return () => clearTimeout(t)
  }, [product])
  if (!product) return null
  return (
    <div className="ptoast" role="status" aria-live="polite" onClick={onClose}>
      <JarImage name={product.name} code={product.code} className="ptoast-jar" />
      <div className="ptoast-t">
        <span className="ptoast-ok">✓ Agregado a tu cotización</span>
        <strong>{product.name}</strong>
        <small>{product.code} · {product.cat}</small>
      </div>
      <button className="ptoast-x" aria-label="Cerrar" onClick={onClose}>×</button>
    </div>
  )
}
