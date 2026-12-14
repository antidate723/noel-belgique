import Reveal from './Reveal.jsx'
import { food, foodSection } from '../content.js'

// Liste à lignes fines : nom à gauche, description à droite
export default function Food() {
  return (
    <section id="saveurs" className="section food">
      <Reveal>
        <h2>{foodSection.title}</h2>
        <p className="sub">{foodSection.subtitle}</p>
      </Reveal>
      <div className="food-list">
        {food.map((f, i) => (
          <Reveal key={f.name} className="food-row" delay={i * 0.04}>
            <h3>{f.name}</h3>
            <p>{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
