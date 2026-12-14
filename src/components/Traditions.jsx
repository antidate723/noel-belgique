import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { traditions, traditionsSection } from '../content.js'

// Carte à retourner au clic
function FlipCard({ item, i }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <Reveal className="tc-wrap" delay={i * 0.05}>
      <button className="tc" onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
        <motion.div
          className="tc-inner"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="tc-face tc-front">
            <span className="tc-index">{String(i + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.short}</p>
            <span className="tc-hint">
              <Icon name="rotate-cw" />
              {traditionsSection.hint}
            </span>
          </div>
          <div className="tc-face tc-back">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </motion.div>
      </button>
    </Reveal>
  )
}

export default function Traditions() {
  return (
    <section id="traditions" className="section traditions">
      <Reveal>
        <h2>{traditionsSection.title}</h2>
        <p className="sub">{traditionsSection.subtitle}</p>
      </Reveal>
      <div className="tc-grid">
        {traditions.map((t, i) => (
          <FlipCard key={t.title} item={t} i={i} />
        ))}
      </div>
    </section>
  )
}
