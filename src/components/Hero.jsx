import { motion } from 'framer-motion'
import Skyline from './Skyline.jsx'
import Icon from './Icon.jsx'
import { hero } from '../content.js'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease },
})

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-content">
        <motion.h1 {...rise(0)}>
          <span className="title-1">{hero.titleLine1}</span>
          <span className="title-2">{hero.titleLine2}</span>
        </motion.h1>
        <motion.p className="tagline" {...rise(0.08)}>
          {hero.tagline}
        </motion.p>
        <motion.div className="flag-rule" aria-hidden="true" {...rise(0.16)}>
          <i />
          <i />
          <i />
        </motion.div>
        <motion.a href="#intro" className="scroll-cue" {...rise(0.24)}>
          <span>{hero.scroll}</span>
          <Icon name="arrow-down" />
        </motion.a>
      </div>

      <div className="skyline-wrap">
        <Skyline />
      </div>
    </header>
  )
}
