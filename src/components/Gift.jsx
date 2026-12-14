import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { giftSection } from '../content.js'

// "Le saviez-vous ?" : un fait qui s'affiche au clic
export default function Gift() {
  const [open, setOpen] = useState(false)

  return (
    <section className="section gift">
      <Reveal>
        <h2>{giftSection.title}</h2>
        <button className="fact-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? giftSection.buttonOpen : giftSection.button}
          <Icon name="chevron-down" />
        </button>
      </Reveal>
      <AnimatePresence>
        {open && (
          <motion.p
            className="fact-text"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {giftSection.revealed}
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  )
}
