// LE CHAPITRE D'UNE VILLE (s'ouvre quand on clique sur une ville de la carte)
// En haut : la scène illustrée de la ville, en grand.
// En dessous : tout le texte (intro, sections, citation, « Le saviez-vous ? »)
// avec les photos façon polaroïd qui restent à côté du texte.
// Tous les textes viennent de content.js → mapSection.cities
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import CityScene from './CityScene.jsx'
import PhotoSlider from './PhotoSlider.jsx'
import { mapSection } from '../content.js'

const ez = [0.22, 1, 0.36, 1]
// un texte peut être une seule phrase "..." ou une liste de paragraphes ["...", "..."]
const paras = (t) => (Array.isArray(t) ? t : t ? String(t).split(/\n\s*\n/) : [])
// petites rotations « posées à la main »
const TILT = [-2.5, 1.8, -1.2, 2.6, -2, 1.2]

const base = import.meta.env.BASE_URL || '/'
const url = (src) => (/^(https?:)?\/\//.test(src) ? src : base + src.replace(/^\/+/, ''))

// Photo plein écran derrière le titre : apparaît en fondu une fois chargée,
// zoom très lent (effet « film »), bouge un peu au scroll et à la souris,
// avec une guirlande lumineuse qui pend en haut.
function Background({ src }) {
  const [state, setState] = useState('loading')
  useEffect(() => {
    const img = new Image()
    img.onload = () => setState('ok')
    img.onerror = () => setState('missing')
    img.src = url(src)
  }, [src])
  if (state !== 'ok') return null
  const bulbs = Array.from({ length: 26 }, (_, i) => {
    const t = (i + 0.5) / 26
    return { x: t * 1600, y: 18 + Math.sin(t * Math.PI) * 70 + Math.sin(t * Math.PI * 6) * 6, d: (i * 0.37) % 2.4 }
  })
  return (
    <motion.div className="ch-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
      <div className="ch-bg-move">
        <img src={url(src)} alt="" draggable="false" />
      </div>
      <div className="ch-bg-grade" />
      <svg className="ch-bg-lights" viewBox="0 0 1600 140" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <path d="M0,18 Q800,158 1600,18" className="cs-wire" />
        {bulbs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r="5" className={i % 3 === 0 ? 'cs-bulb red' : 'cs-bulb'} style={{ animationDelay: `${b.d}s` }} />
        ))}
      </svg>
    </motion.div>
  )
}

export default function CityChapter({ city, index, n, next, prev, mobile, onClose, onNext, onPrev }) {
  const L = mapSection.labels || {}
  const scroller = useRef(null)
  const sceneRef = useRef(null)
  const { scrollY } = useScroll({ container: scroller })

  // parallax de la scène + le titre qui s'envole quand on descend
  useMotionValueEvent(scrollY, 'change', (y) => {
    const h = scroller.current ? scroller.current.clientHeight : 1
    sceneRef.current?.style.setProperty('--t', Math.min(1, y / h))
  })
  const heroY = useTransform(scrollY, [0, 600], [0, -140])
  const heroO = useTransform(scrollY, [0, 450], [1, 0])
  const cueO = useTransform(scrollY, [0, 120], [1, 0])

  useEffect(() => {
    const s = sceneRef.current
    if (s) {
      s.style.setProperty('--o', 1)
      s.style.setProperty('--t', 0)
    }
  }, [])

  const onMove = (e) => {
    const el = scroller.current
    if (!el || mobile) return
    el.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5) * 2)
    el.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5) * 2)
  }

  const vp = { root: scroller, once: true, amount: 0.25 }
  const rise = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: vp,
    transition: { duration: 0.8, ease: ez },
  }
  const sections = city.sections || []
  const facts = city.facts || []

  return (
    <div className="ch" ref={scroller} onMouseMove={onMove}>
      {/* barre du tour : ville précédente · 01/04 · ville suivante (toujours visible) */}
      {n > 1 && (
        <nav className="ch-tour" aria-label="Tour des villes" title={L.keys || ''}>
          <button className="ch-tour-btn" onClick={onPrev} disabled={!prev} aria-label={prev ? `${L.prev || 'Ville précédente'} : ${prev.city}` : L.prev || 'Ville précédente'}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5" />
            <path d="m11 6-6 6 6 6" />
          </svg>
            {!mobile && prev && <span>{prev.city}</span>}
          </button>
          <span className="ch-tour-dots" aria-hidden="true">
            {Array.from({ length: n }, (_, k) => (
              <i key={k} className={k === index ? 'on' : k < index ? 'done' : ''} />
            ))}
          </span>
          <button className="ch-tour-btn next" onClick={onNext} aria-label={next ? `${L.next || 'Ville suivante'} : ${next.city}` : L.finish || 'Fin du tour'}>
            {!mobile && <span>{next ? next.city : L.finish || 'Fin du tour'}</span>}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
          </button>
        </nav>
      )}
      <button className="ch-close" onClick={onClose} aria-label={L.close || 'Fermer'}>
        <span>{L.close || 'Fermer'}</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      {/* ---------- HERO ---------- */}
      <header className="ch-hero">
        <CityScene ref={sceneRef} kind={city.scene} index={index} mobile={mobile} visible />
        {/* photo de fond (content.js → background). Si elle manque, on garde le dessin. */}
        {city.background && <Background src={city.background} />}
        <div className="ch-hero-shade" />
        <motion.div className="ch-hero-in" style={{ y: heroY, opacity: heroO }}>
          <motion.div className="ch-count" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.6, ease: ez }}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <i />
            <span>{String(n).padStart(2, '0')}</span>
          </motion.div>
          <h2 className="ch-city" aria-label={city.city}>
            {city.city.split(' ').map((word, w) => (
              <span className="ch-word" key={w} aria-hidden="true">
                {[...word].map((ch, k) => (
                  <span className="ch-ch" key={k}>
                    <motion.span
                      initial={{ y: '115%', rotate: 10 }}
                      animate={{ y: '0%', rotate: 0 }}
                      transition={{ delay: 0.55 + (w * 6 + k) * 0.045, duration: 0.8, ease: ez }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </h2>
          {city.tradition && (
            <motion.p className="ch-tag" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6, ease: ez }}>
              {city.tradition}
            </motion.p>
          )}
          {city.note && (
            <motion.p
              className="hand ch-note"
              initial={{ opacity: 0, rotate: -8, scale: 0.8 }}
              animate={{ opacity: 1, rotate: -4, scale: 1 }}
              transition={{ delay: 1.3, type: 'spring', stiffness: 160, damping: 12 }}
            >
              {city.note}
            </motion.p>
          )}
        </motion.div>
        <motion.div className="ch-cue" style={{ opacity: cueO }}>
          <span>{L.scroll || 'Défiler'}</span>
          <i />
        </motion.div>
      </header>

      {/* ---------- TEXTE + PHOTOS ---------- */}
      <div className="ch-body">
        <div className="ch-text">
          {paras(city.intro).map((p, k) => (
            <motion.p className="ch-lead" key={k} {...rise}>
              {p}
            </motion.p>
          ))}

          {/* sur téléphone, les photos viennent après l'intro */}
          {mobile && city.photos && city.photos.length > 0 && (
            <motion.div className="ch-photos-m" {...rise}>
              <PhotoSlider photos={city.photos} polaroid />
            </motion.div>
          )}

          {sections.map((s, k) => (
            <motion.section className="ch-sec" key={k} {...rise}>
              <div className="ch-sec-head">
                <span className="ch-num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
              </div>
              {paras(s.text).map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {s.note && <p className="hand ch-aside">{s.note}</p>}
            </motion.section>
          ))}

          {city.quote && city.quote.text && (
            <motion.blockquote className="ch-quote" {...rise}>
              <span className="ch-qmark" aria-hidden="true">“</span>
              <p>{city.quote.text}</p>
              {city.quote.author && <cite>{city.quote.author}</cite>}
            </motion.blockquote>
          )}

          {facts.length > 0 && (
            <div className="ch-facts">
              <motion.h3 className="hand" {...rise}>
                {L.facts || 'Le saviez-vous ?'}
              </motion.h3>
              <div className="ch-notes">
                {facts.map((f, k) => (
                  <motion.div
                    className="ch-sticky-note"
                    key={k}
                    initial={{ opacity: 0, y: 60, rotate: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, rotate: TILT[k % TILT.length], scale: 1 }}
                    whileHover={{ rotate: 0, scale: 1.04, y: -6 }}
                    viewport={vp}
                    transition={{ type: 'spring', stiffness: 140, damping: 14, delay: (k % 3) * 0.08 }}
                  >
                    <i className="tape" aria-hidden="true" />
                    {f}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>

        {!mobile && city.photos && city.photos.length > 0 && (
          <aside className="ch-side">
            <motion.div
              className="ch-sticky"
              initial={{ opacity: 0, rotate: 8, y: 80 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              viewport={{ root: scroller, once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 90, damping: 15 }}
            >
              <PhotoSlider photos={city.photos} polaroid />
            </motion.div>
          </aside>
        )}
      </div>

      {/* ---------- VILLE SUIVANTE ---------- */}
      <footer className="ch-end">
        {n > 1 && (
          <button className="ch-next" onClick={onNext}>
            <span className="ch-next-label">{next ? L.next || 'Ville suivante' : L.finish || 'Fin du tour'}</span>
            <span className="ch-next-city">
              {next ? next.city : L.finishGo || 'Continuer la visite'}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </span>
            <span className="ch-next-trad">{next ? next.tradition : L.finishSub}</span>
          </button>
        )}
        <button className="ch-back" onClick={onClose}>
          {L.back || 'Retour à la carte'}
        </button>
      </footer>
    </div>
  )
}
