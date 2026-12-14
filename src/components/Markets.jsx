import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { markets, marketsSection } from '../content.js'

// Onglets soulignés, l'indicateur glisse (layoutId)
export default function Markets() {
  const [active, setActive] = useState(0)
  const m = markets[active]

  return (
    <section id="marches" className="section markets">
      <Reveal>
        <h2>{marketsSection.title}</h2>
        <p className="sub">{marketsSection.subtitle}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="tabs" role="tablist">
          {markets.map((mk, i) => (
            <button
              key={mk.city}
              role="tab"
              aria-selected={i === active}
              className={i === active ? 'tab active' : 'tab'}
              onClick={() => setActive(i)}
            >
              {i === active && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} />}
              <span className="tab-label">{mk.city}</span>
            </button>
          ))}
        </div>

        <div className="market-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={m.city}
              className="market-card"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
