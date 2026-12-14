// LA PLONGÉE DANS LES VILLES
// Au scroll : la caméra vole au-dessus de la carte de Belgique, plonge dans
// chaque ville, un portail circulaire s'ouvre et on entre dans la ville
// (scène illustrée + texte). Puis on ressort et on vole vers la ville suivante.
// Tous les textes sont dans content.js → mapSection.
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, cubicBezier, motion, transform, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import Icon from './Icon.jsx'
import CityScene from './CityScene.jsx'
import PhotoSlider from './PhotoSlider.jsx'
import { mapSection } from '../content.js'

// Projection simple : 1° de longitude ≈ 70,5 km, 1° de latitude ≈ 111 km (à 50,5° N)
const LON0 = 2.4
const LAT0 = 51.6
const proj = (lon, lat) => [(lon - LON0) * 70.5, (LAT0 - lat) * 111]

// Contour simplifié de la Belgique (lon, lat)
const OUTLINE = [
  [2.54, 51.09], [2.75, 51.15], [2.92, 51.23], [3.2, 51.33], [3.37, 51.37],
  [3.55, 51.29], [3.85, 51.21], [4.24, 51.37], [4.38, 51.43], [4.76, 51.43],
  [4.99, 51.47], [5.2, 51.3], [5.55, 51.26], [5.85, 51.1], [5.72, 50.93],
  [5.7, 50.76], [6.02, 50.75], [6.3, 50.56], [6.4, 50.33], [6.13, 50.13],
  [5.98, 49.98], [5.8, 49.82], [5.83, 49.55], [5.5, 49.5], [5.3, 49.62],
  [4.85, 49.79], [4.7, 50.0], [4.2, 49.96], [4.12, 50.28], [3.7, 50.35],
  [3.3, 50.52], [3.15, 50.78], [2.63, 50.81],
]
const outlinePath = 'M' + OUTLINE.map(([lo, la]) => proj(lo, la).map((n) => n.toFixed(1)).join(',')).join(' L') + ' Z'

const WORLD_W = 300
const WORLD_H = 250
const CENTER = proj(4.45, 50.5)

const LABELS = [
  { t: 'Mer du Nord', lon: 2.3, lat: 51.5 },
  { t: 'Pays-Bas', lon: 4.7, lat: 51.62 },
  { t: 'Allemagne', lon: 6.55, lat: 50.2 },
  { t: 'France', lon: 3.5, lat: 49.85 },
]

// petits points de « villages » pour donner de la matière quand on zoome
const DOTS = (() => {
  const out = []
  let s = 7
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 260; i++) out.push([2.6 + r() * 3.7, 49.55 + r() * 1.9])
  return out.map(([lo, la]) => proj(lo, la))
})()

const ease = cubicBezier(0.65, 0, 0.35, 1)
const HEAD = 0.04 // début : carte entière
const TAIL = 0.05 // fin : retour à la carte entière
const clamp01 = (v) => Math.min(1, Math.max(0, v))

export default function MapTour() {
  const { cities } = mapSection
  const n = cities.length
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const worldRef = useRef(null)
  const routeRef = useRef(null)
  const ringRef = useRef(null)
  const headRef = useRef(null)
  const hintRef = useRef(null)
  const sceneRefs = useRef([])
  const [near, setNear] = useState(-1)
  const [inside, setInside] = useState(-1)
  const [reduce, setReduce] = useState(false)
  const [mobile, setMobile] = useState(false)

  const pts = cities.map((c) => proj(c.lon, c.lat))
  const cum = [0]
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const total = cum[n - 1] || 1
  const routePath = 'M' + pts.map((p) => p.join(',')).join(' L')

  useEffect(() => {
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const m = () => setMobile(window.innerWidth < 760)
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.7 })

  const apply = useCallback(
    (p) => {
      const stage = stageRef.current
      const world = worldRef.current
      if (!stage || !world) return
      const W = stage.clientWidth
      const H = stage.clientHeight
      const mob = W < 760
      // où la ville visée apparaît à l'écran
      const tx = mob ? W / 2 : W * 0.66
      const ty = mob ? H * 0.34 : H * 0.5
      const s0 = Math.min((mob ? W * 0.92 : W * 0.56) / WORLD_W, (mob ? H * 0.46 : H * 0.8) / WORLD_H) * 1.15
      const sCity = s0 * 3.2
      const sDeep = s0 * 70
      const L = (1 - HEAD - TAIL) / n

      // ----- caméra : position + zoom (interpolé en log pour un zoom régulier)
      const xs = [0, HEAD]
      const cx = [CENTER[0], CENTER[0]]
      const cy = [CENTER[1], CENTER[1]]
      const ls = [Math.log(s0), Math.log(s0)]
      const push = (x, pt, s) => {
        xs.push(x)
        cx.push(pt[0])
        cy.push(pt[1])
        ls.push(Math.log(s))
      }
      for (let i = 0; i < n; i++) {
        const a = HEAD + L * i
        if (i > 0) {
          // saut entre deux villes : on dézoome un peu au milieu du vol
          const mid = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]
          push(a + 0.08 * L, mid, sCity * 0.55)
        }
        push(a + 0.24 * L, pts[i], sCity)
        push(a + 0.38 * L, pts[i], sDeep)
        push(a + 0.86 * L, pts[i], sDeep)
        push(a + 0.96 * L, pts[i], sCity)
      }
      push(1, CENTER, s0)
      const opts = { ease, clamp: true }
      const x = transform(p, xs, cx, opts)
      const y = transform(p, xs, cy, opts)
      const s = Math.exp(transform(p, xs, ls, opts))

      world.style.setProperty('--s', s)
      world.style.transform = `translate3d(${tx - x * s}px, ${ty - y * s}px, 0) scale(${s})`

      // ----- portail : 0 = fermé, 1 = plein écran
      const ox = [0]
      const ov = [0]
      for (let i = 0; i < n; i++) {
        const a = HEAD + L * i
        ox.push(a + 0.28 * L, a + 0.4 * L, a + 0.85 * L, a + 0.93 * L)
        ov.push(0, 1, 1, 0)
      }
      ox.push(1)
      ov.push(0)
      const o = transform(p, ox, ov, { clamp: true })

      const idx = Math.min(n - 1, Math.max(0, Math.floor((p - HEAD) / L)))
      const a = HEAD + L * idx
      const t = clamp01((p - (a + 0.28 * L)) / (0.65 * L))
      const maxR = Math.hypot(Math.max(tx, W - tx), Math.max(ty, H - ty)) + 40
      const R = maxR * Math.pow(o, 1.8)

      sceneRefs.current.forEach((el, i) => {
        if (!el) return
        const show = i === idx && o > 0.001
        el.style.visibility = show ? 'visible' : 'hidden'
        if (show) {
          el.style.clipPath = o >= 0.999 ? 'none' : `circle(${R}px at ${tx}px ${ty}px)`
          el.style.setProperty('--o', o)
          el.style.setProperty('--t', t)
        }
      })

      // anneau lumineux sur le bord du portail
      const ring = ringRef.current
      if (ring) {
        ring.style.opacity = o > 0.001 && o < 0.999 ? Math.min(1, 4 * o * (1 - o) + 0.2) : 0
        ring.style.width = ring.style.height = `${R * 2}px`
        ring.style.transform = `translate3d(${tx - R}px, ${ty - R}px, 0)`
      }

      // ----- trajet qui se dessine d'une ville à l'autre
      const rx = [0]
      const rv = [0]
      for (let i = 1; i < n; i++) {
        const ai = HEAD + L * i
        rx.push(ai - 0.04 * L, ai + 0.24 * L)
        rv.push(cum[i - 1], cum[i])
      }
      rx.push(1)
      rv.push(total)
      if (routeRef.current) {
        const d = rx.length > 2 ? transform(p, rx, rv, opts) : 0
        routeRef.current.style.strokeDashoffset = total - d
      }

      // titre + indication visibles seulement au début
      const headO = transform(p, [0, HEAD + 0.12 * L, 1 - TAIL * 0.6, 1], [1, 0, 0, 1], { clamp: true })
      if (headRef.current) headRef.current.style.opacity = headO
      if (hintRef.current) hintRef.current.style.opacity = transform(p, [0, HEAD + 0.1 * L], [1, 0], { clamp: true })

      const nearIdx = p < HEAD || p > 1 - TAIL * 0.5 ? -1 : idx
      setNear((v) => (v === nearIdx ? v : nearIdx))
      const ins = o > 0.6 ? idx : -1
      setInside((v) => (v === ins ? v : ins))
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, total]
  )

  useMotionValueEvent(progress, 'change', apply)
  useEffect(() => {
    apply(progress.get())
    const onResize = () => apply(progress.get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [apply, progress, reduce, mobile])

  // parallax à la souris dans la scène
  const onMove = (e) => {
    const st = stageRef.current
    if (!st) return
    const r = st.getBoundingClientRect()
    st.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2)
    st.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2)
  }

  const current = inside >= 0 ? cities[inside] : null

  return (
    <section className={reduce ? 'map map-static' : 'map'} aria-label={mapSection.title}>
      <div className="map-track" ref={trackRef} style={reduce ? undefined : { height: `${n * 260 + 100}vh` }}>
        <div className="map-stage" ref={stageRef} onMouseMove={reduce ? undefined : onMove}>
          <div className="map-grid" aria-hidden="true" />
          <div className="map-head" ref={headRef}>
            <h2>{mapSection.title}</h2>
            <p className="sub">{mapSection.subtitle}</p>
          </div>

          <div className="map-world" ref={worldRef} style={{ width: WORLD_W, height: WORLD_H }} aria-hidden="true">
            <svg width={WORLD_W} height={WORLD_H} viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} style={{ overflow: 'visible' }}>
              <defs>
                <clipPath id="be-clip">
                  <path d={outlinePath} />
                </clipPath>
              </defs>
              <path d={outlinePath} className="map-land-glow" />
              <path d={outlinePath} className="map-land" />
              <g clipPath="url(#be-clip)">
                {DOTS.map(([dx, dy], i) => (
                  <circle key={i} cx={dx} cy={dy} r="0.45" className="map-village" />
                ))}
              </g>
              {n > 1 && (
                <>
                  <path d={routePath} className="map-route-bg" />
                  <path
                    d={routePath}
                    ref={routeRef}
                    className="map-route"
                    style={{ strokeDasharray: total, strokeDashoffset: total }}
                  />
                </>
              )}
            </svg>
            {LABELS.map((l) => {
              const [x, y] = proj(l.lon, l.lat)
              return (
                <span key={l.t} className="map-pin map-region" style={{ left: x, top: y }}>
                  <span className="map-pin-in">{l.t}</span>
                </span>
              )
            })}
            {cities.map((c, i) => (
              <span key={c.city} className={i === near ? 'map-pin on' : 'map-pin'} style={{ left: pts[i][0], top: pts[i][1] }}>
                <span className="map-pin-in">
                  <i className="map-dot" />
                  <span className="map-name">{c.city}</span>
                </span>
              </span>
            ))}
          </div>

          {!reduce && (
            <>
              {cities.map((c, i) => (
                <CityScene
                  key={c.city}
                  ref={(el) => (sceneRefs.current[i] = el)}
                  kind={c.scene}
                  index={i}
                  mobile={mobile}
                />
              ))}
              <div className="portal-ring" ref={ringRef} aria-hidden="true" />
              <div className={current ? 'dive-scrim on' : 'dive-scrim'} aria-hidden="true" />
            </>
          )}

          <div className="dive-text-wrap">
            {reduce ? (
              <ul className="map-list">
                {cities.map((c) => (
                  <li key={c.city}>
                    <h3>{c.city}</h3>
                    <p className="map-trad">{c.tradition}</p>
                    <p>{c.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <AnimatePresence mode="wait">
                {current && <CityText key={current.city} city={current} i={inside} n={n} />}
              </AnimatePresence>
            )}
          </div>

          {!reduce && (
            <p className="map-hint" ref={hintRef}>
              {mapSection.hint}
              <Icon name="arrow-down" />
            </p>
          )}

          {!reduce && (
            <div className="map-ticks" aria-hidden="true">
              {cities.map((c, i) => (
                <i key={c.city} className={i === near ? 'on' : ''} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- le texte qui apparaît dans la ville ---------- */
const ez = [0.22, 1, 0.36, 1]
const wrapV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  exit: { opacity: 0, y: -24, filter: 'blur(8px)', transition: { duration: 0.3, ease: ez } },
}
const lineV = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: ez } },
}
const titleV = { hidden: {}, show: { transition: { staggerChildren: 0.035 } } }
const charV = {
  hidden: { y: '110%', rotate: 8, opacity: 0 },
  show: { y: '0%', rotate: 0, opacity: 1, transition: { duration: 0.7, ease: ez } },
}

const photoV = {
  hidden: { opacity: 0, scale: 0.85, rotate: 3, y: 40 },
  show: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { duration: 0.9, ease: ez, delay: 0.15 } },
}

function CityText({ city, i, n }) {
  return (
    <motion.div className="dive-layout" variants={wrapV} initial="hidden" animate="show" exit="exit">
      <div className="dive-card">
      <motion.div className="dive-count" variants={lineV}>
        <span>{String(i + 1).padStart(2, '0')}</span>
        <i />
        <span>{String(n).padStart(2, '0')}</span>
      </motion.div>
      <motion.h3 className="dive-city" variants={titleV} aria-label={city.city}>
        {city.city.split(' ').map((word, w) => (
          <span className="dive-word" key={w} aria-hidden="true">
            {[...word].map((ch, k) => (
              <span className="dive-ch" key={k}>
                <motion.span variants={charV}>{ch}</motion.span>
              </span>
            ))}
          </span>
        ))}
      </motion.h3>
      {city.tradition && (
        <motion.p className="dive-trad" variants={lineV}>
          {city.tradition}
        </motion.p>
      )}
      {city.text && (
        <motion.p className="dive-body" variants={lineV}>
          {city.text}
        </motion.p>
      )}
      {city.facts && city.facts.length > 0 && (
        <motion.ul className="dive-facts" variants={titleV}>
          {city.facts.map((f) => (
            <motion.li key={f} variants={lineV}>
              {f}
            </motion.li>
          ))}
        </motion.ul>
      )}
      </div>
      {city.photos && city.photos.length > 0 && (
        <motion.div className="dive-photos" variants={photoV}>
          <PhotoSlider photos={city.photos} />
        </motion.div>
      )}
    </motion.div>
  )
}
