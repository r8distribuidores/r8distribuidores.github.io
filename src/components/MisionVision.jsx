import { mision, vision, valores } from '../data.js'

// Sección "Quiénes somos": misión, visión y valores (se editan en data.js)
export default function MisionVision() {
  return (
    <section id="quienes-somos" className="sec tint">
      <div className="w">
        <div className="head">
          <h2>Quiénes somos</h2>
        </div>
        <div className="mv">
          <article className="mv-card">
            <span className="mv-k">Misión</span>
            <p>{mision}</p>
          </article>
          <article className="mv-card">
            <span className="mv-k r">Visión</span>
            <p>{vision}</p>
          </article>
        </div>
        <h3 className="mv-vt">Nuestros valores</h3>
        <ul className="mv-val">
          {valores.map((v) => (
            <li key={v.title}>
              <strong>{v.title}</strong>
              <span>{v.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
