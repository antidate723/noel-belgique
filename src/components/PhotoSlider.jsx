// Slider de poze pentru fiecare oraș.
// Pozele trec singure (la fiecare 4,5 s), cu zoom lent pe poză (efect Ken Burns).
// Se poate da click pe săgeți / puncte, sau swipe pe telefon.
// Dacă o poză lipsește, apare un dreptunghi care spune ce fișier lipsește.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const DELAY = 4500
const base = import.meta.env.BASE_URL || '/'
const url = (src) => (/^(https?:)?\/\//.test(src) ? src : base + src.replace(/^\/+/, ''))

const variants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', scale: 1.08, opacity: 0.4 }),
  center: { x: '0%', scale: 1, opacity: 1, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } },
  exit: (dir) => ({ x: dir > 0 ? '-35%' : '35%', scale: 0.92, opacity: 0, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }),
}

export function Photo({ photo }) {
  const [broken, setBroken] = useState(false)
  if (broken)
    return (
      <div className="ps-missing" data-no-translate>
        <span>Poza lipsește</span>
        <code>public/{photo.src.replace(/^\/+/, '')}</code>
      </div>
    )
  return (
    <motion.img
      src={url(photo.src)}
      alt={photo.caption || ''}
      draggable="false"
      onError={() => setBroken(true)}
      initial={{ scale: 1.15 }}
      animate={{ scale: 1 }}
      transition={{ duration: DELAY / 1000 + 1.5, ease: 'linear' }}
    />
  )
}

export default function PhotoSlider({ photos = [], polaroid = false }) {
  const [[i, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const n = photos.length
  const go = (d) => setState(([cur]) => [(cur + d + n) % n, d])
  const goTo = (k) => setState(([cur]) => [k, k >= cur ? 1 : -1])

  useEffect(() => {
    if (n < 2 || paused) return
    const id = setTimeout(() => go(1), DELAY)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused, n])

  if (!n) return null
  const photo = photos[i]

  return (
    <div className={polaroid ? 'ps polaroid' : 'ps'} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {polaroid && <i className="tape" aria-hidden="true" />}
      <div className="ps-frame">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={i}
            className="ps-slide"
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag={n > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(e, info) => {
              if (info.offset.x < -60) go(1)
              else if (info.offset.x > 60) go(-1)
            }}
          >
            <Photo photo={photo} />
          </motion.div>
        </AnimatePresence>

        {n > 1 && (
          <>
            <button className="ps-arrow prev" onClick={() => go(-1)} aria-label="Photo précédente">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button className="ps-arrow next" onClick={() => go(1)} aria-label="Photo suivante">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>
            {/* bara de progres a pozei curente */}
            <div className="ps-bars">
              {photos.map((_, k) => (
                <button key={k} className="ps-bar" onClick={() => goTo(k)} aria-label={`Photo ${k + 1}`}>
                  <i
                    key={k === i ? `on-${i}` : 'off'}
                    className={k < i ? 'done' : k === i ? (paused ? 'run paused' : 'run') : ''}
                    style={{ animationDuration: `${DELAY}ms` }}
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          className="ps-caption"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          <span>{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          {photo.caption}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
