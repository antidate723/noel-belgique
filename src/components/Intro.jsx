import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { intro } from '../content.js'

function Word({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.25, 1])
  return (
    <motion.span style={{ opacity }}>
      {word}
      {' '}
    </motion.span>
  )
}

// Cuvintele se aprind pe rând în timp ce dai scroll
export default function Intro() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = intro.split(' ')
  return (
    <section id="intro" className="intro" ref={ref}>
      <p>
        {words.map((w, i) => {
          const start = i / words.length
          const end = start + 1 / words.length
          return <Word key={i} word={w} range={[start, end]} progress={scrollYProgress} />
        })}
      </p>
    </section>
  )
}
