// Envase R8 dibujado con el nombre del producto, lote y fechas en la etiqueta.
// Usa solo dos fotos para todos los productos (así la página no pesa):
//   public/productos/pote-r8.webp   → polvos y sólidos
//   public/fichas/frasco-r8.webp    → líquidos (frasco blanco con tapa azul)
const BASE = import.meta.env.BASE_URL

// ¿Es líquido? Se decide por el nombre del producto
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const SOLIDOS = /cetilic|estearilic|cetoestearilic|polivinilic|polvo|granulad|escamas|lentejas|cristal|pasta|solida|manteca|cera |4000|6000|1500|3350/
const LIQUIDOS = /liquid|\bliq\b|liq\.|aceite|esencia|extracto .*(liq|glicol|fluido|hidroglic)|fluido|tintura|alcohol|glicerin|propilenglicol|propanediol|silicona|sorbitol|parafina|polietilenglicol (400|600)|carbowax (400|600)|polisorbato|tween|cocamid|betaina|texapon n|acido acetico|acido lactico|acido fosforico|glicolico 70|trementina|terpineol|miristato|palmitato de isopropilo|isopropilo (miristato|palmitato)|cetiol|transcutol|pyrol|pirrolidona|dimetilsulfoxido|dmso|deet|icaridina|picaridina|dietiltoluamida|colodium|metil salicilato|salicilato de metilo|emulsion|lipestab|liposomad|sci 8|plantacare|plantapon|genapol|comperlan|ciclopentasiloxano|antiespumante|laca|vitamina e acetato|vitamina a palmitato|omega|saw palmetto \(aceite\)/
export const esLiquido = (name) => {
  const n = norm(name)
  return LIQUIDOS.test(n) && !SOLIDOS.test(n)
}

// Lote y fechas fijos para cada código (siempre salen iguales)
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
export const loteDe = (code) => `2026${String(hash(code) % 9000 + 1000)}`

// Parte el nombre en líneas cortas para que entre en la etiqueta
function lineas(nombre, max) {
  const out = []
  let l = ''
  for (const w of nombre.toUpperCase().replace(/\s*\(.*?\)\s*/g, ' ').trim().split(/\s+/)) {
    if ((l + ' ' + w).trim().length > max && l) { out.push(l); l = w } else l = (l + ' ' + w).trim()
  }
  if (l) out.push(l)
  return out.slice(0, 3)
}

export default function Envase({ code, name, className = '' }) {
  const liq = esLiquido(name)
  const lote = loteDe(code)
  if (liq) {
    const ls = lineas(name, 15)
    const fs = ls.some((x) => x.length > 12) ? 19 : 22
    const y0 = 372 - (ls.length - 1) * 8
    return (
      <svg className={`envase ${className}`} viewBox="0 0 320 670" role="img" aria-label={name}>
        <image href={`${BASE}fichas/frasco-r8.webp`} width="320" height="670" />
        <g fontFamily="Poppins, sans-serif" fill="#1b2238" textAnchor="middle">
          {ls.map((t, i) => <text key={i} x="160" y={y0 + i * 25} fontSize={fs} fontWeight="600">{t}</text>)}
        </g>
        <g fontFamily="Poppins, sans-serif" fontSize="13" fill="#1b2238">
          <text x="68" y="462">LOTE:</text><text x="252" y="462" textAnchor="end">{lote}</text>
          <text x="68" y="480">FECHA MAN:</text><text x="252" y="480" textAnchor="end">11.2026</text>
          <text x="68" y="498">FECHA EXP:</text><text x="252" y="498" textAnchor="end">11.2028</text>
        </g>
      </svg>
    )
  }
  const ls = lineas(name, 18)
  const fs = ls.some((x) => x.length > 14) ? 25 : 30
  const y0 = 462 - (ls.length - 1) * 16
  return (
    <svg className={`envase ${className}`} viewBox="0 0 483 700" role="img" aria-label={name}>
      <image href={`${BASE}productos/pote-r8.webp`} width="483" height="700" />
      <g fontFamily="Poppins, sans-serif" fill="#1b2238" textAnchor="middle">
        {ls.map((t, i) => <text key={i} x="241" y={y0 + i * 32} fontSize={fs} fontWeight="600">{t}</text>)}
      </g>
      <g fontFamily="Poppins, sans-serif" fontSize="17" fill="#1b2238">
        <text x="292" y="522">{lote}</text><text x="292" y="551">11.2026</text><text x="292" y="579">11.2028</text>
      </g>
    </svg>
  )
}
