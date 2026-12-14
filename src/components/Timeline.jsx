import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { timeline, timelineSection } from '../content.js'

// Calendrier vertical : la ligne se remplit au scroll, la date est l'élément principal
export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section id="calendrier" className="section timeline" ref={ref}>
      <Reveal>
        <h2>{timelineSection.title}</h2>
        <p className="sub">{timelineSection.subtitle}</p>
      </Reveal>

      <div className="tl-wrap">
        <div className="tl-line" aria-hidden="true">
          <motion.div className="tl-fill" style={{ scaleY }} />
        </div>
        {timeline.map((item) => (
          <Reveal key={item.date} className="tl-item">
            <span className="tl-date">{item.date}</span>
            <span className="tl-dot" aria-hidden="true" />
            <div className="tl-body">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
