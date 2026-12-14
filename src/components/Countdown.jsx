import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { countdown } from '../content.js'

function target() {
  const now = new Date()
  let t = new Date(now.getFullYear(), 11, 25, 0, 0, 0)
  // după Crăciun, numără spre anul următor
  if (now > new Date(now.getFullYear(), 11, 25, 23, 59, 59)) t = new Date(now.getFullYear() + 1, 11, 25)
  return t
}

function diff() {
  const now = new Date()
  const t = target()
  const ms = t - now
  if (ms <= 0) return null
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  }
}

function Digit({ value, label }) {
  const v = String(value).padStart(2, '0')
  return (
    <div className="cd-box">
      <div className="cd-num">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={v}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {v}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="cd-label">{label}</div>
    </div>
  )
}

export default function Countdown() {
  const [t, setT] = useState(diff())
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="section countdown">
      <Reveal>
        <h2>{countdown.title}</h2>
        <p className="sub">{countdown.subtitle}</p>
      </Reveal>
      <Reveal delay={0.1}>
        {t ? (
          <div className="cd-row">
            <Digit value={t.days} label={countdown.labels.days} />
            <Digit value={t.hours} label={countdown.labels.hours} />
            <Digit value={t.minutes} label={countdown.labels.minutes} />
            <Digit value={t.seconds} label={countdown.labels.seconds} />
          </div>
        ) : (
          <p className="its-today">{countdown.itsToday}</p>
        )}
      </Reveal>
      
    </section>
  )
}
