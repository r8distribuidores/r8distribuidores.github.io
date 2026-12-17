// Ilustración de la portada: estante de farmacia dentro de un hexágono (como el logo)
const HEX = '230,12 424,108 424,312 230,408 36,312 36,108'

// Fotos reales de los envases de R8 (public/productos/). Para cambiar una foto,
// reemplaza el archivo o cambia el nombre aquí. h = alto en el dibujo.
const BASE = import.meta.env.BASE_URL
const PHOTOS = [
  { src: 'productos/sodio-fosfato-1kg.webp', alt: 'Pote de 1 kg', x: 60, h: 190, ratio: 0.691 },
  { src: 'productos/acido-ascorbico-500g.webp', alt: 'Pote de 500 g', x: 203, h: 156, ratio: 0.691 },
  { src: 'productos/l-glutamina-100g.webp', alt: 'Frasco de 100 g', x: 323, h: 128, ratio: 0.608 },
]

function Photo({ src, x, h, ratio, delay }) {
  const w = h * ratio
  return (
    <g className="bt" style={{ animationDelay: `${delay}s` }} filter="url(#sh)">
      <ellipse cx={x + w / 2} cy="301" rx={w * 0.55} ry="5" fill="#0B1240" opacity=".3" />
      <image href={`${BASE}${src}`} x={x} y={301 - h} width={w} height={h} preserveAspectRatio="xMidYMax meet" />
    </g>
  )
}

export default function HeroArt() {
  return (
    <svg className="art" viewBox="0 0 460 420" role="img" aria-label="Envases de R8 Distribuidores de 1 kg, 500 g y 100 g sobre un estante">
      <defs>
        <clipPath id="hx"><polygon points={HEX} /></clipPath>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F9FE" />
          <stop offset="1" stopColor="#D9E3F7" />
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".42" r=".55">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="amb" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E8AE49" />
          <stop offset=".45" stopColor="#C98A2B" />
          <stop offset="1" stopColor="#8F5A14" />
        </linearGradient>
        <linearGradient id="jar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E9EDF5" />
          <stop offset=".18" stopColor="#FFFFFF" />
          <stop offset=".7" stopColor="#F4F6FA" />
          <stop offset="1" stopColor="#C9D1E3" />
        </linearGradient>
        <linearGradient id="lid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E4E9F2" />
          <stop offset=".25" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#CDD4E4" />
        </linearGradient>
        <linearGradient id="cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3A4FB8" />
          <stop offset=".5" stopColor="#2B3F9A" />
          <stop offset="1" stopColor="#141E5E" />
        </linearGradient>
        <linearGradient id="liq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7C93EA" />
          <stop offset="1" stopColor="#2B3F9A" />
        </linearGradient>
        <linearGradient id="shelf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A3A9E" />
          <stop offset="1" stopColor="#141E5E" />
        </linearGradient>
        <filter id="sh" x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#0B1240" floodOpacity=".22" />
        </filter>
      </defs>

      <polygon points={HEX} fill="url(#bg)" />
      <g clipPath="url(#hx)">
        <rect x="36" y="12" width="388" height="400" fill="url(#glow)" />
        {/* panal decorativo, eco del hexágono del logo */}
        <g fill="none" stroke="#2B3F9A" strokeOpacity=".16" strokeWidth="1.6">
          <polygon points="120,60 142,72 142,98 120,110 98,98 98,72" />
          <polygon points="164,86 186,98 186,124 164,136 142,124 142,98" />
          <polygon points="340,70 362,82 362,108 340,120 318,108 318,82" />
          <polygon points="384,96 406,108 406,134 384,146 362,134 362,108" />
        </g>
        {/* estante */}
        <path d="M36 300H424" stroke="#fff" strokeWidth="2" opacity=".0" />
        <rect x="36" y="300" width="388" height="16" fill="url(#shelf)" />
        <rect x="36" y="300" width="388" height="3" fill="#C8302F" />
        <rect x="36" y="316" width="388" height="100" fill="#141E5E" />

        <g>
          <polygon points="230,330 252,342.5 252,367.5 230,380 208,367.5 208,342.5" fill="none" stroke="#C8302F" strokeWidth="2.4" />
          <text x="230" y="362" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff" fontFamily="'Bodoni Moda', Georgia, serif">R8</text>
        </g>
        {PHOTOS.map((p, k) => <Photo key={p.src} {...p} delay={0.1 + k * 0.15} />)}
      </g>

      <polygon points={HEX} fill="none" stroke="#2B3F9A" strokeWidth="8" strokeLinejoin="round" />
      <polygon points="230,30 408,116 408,304 230,392 52,304 52,116" fill="none" stroke="#C8302F" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  )
}
