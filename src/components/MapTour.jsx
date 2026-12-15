// LA CARTE INTERACTIVE
// La carte entre dans la page en s'inclinant (3D). On clique sur une ville :
// la caméra plonge dedans, un portail circulaire s'ouvre et on entre dans
// le « chapitre » de la ville (CityChapter.jsx), une page entière avec tout le texte.
// « Ville suivante » : on ressort et la caméra vole jusqu'à la ville suivante.
// Tous les textes sont dans content.js → mapSection.
import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import CityChapter from './CityChapter.jsx'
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

const WORLD_W = 300 // taille de la carte en « unités carte »
const WORLD_H = 250
const CENTER = proj(4.45, 50.5)

const LABELS = [
  { t: 'Mer du Nord', lon: 2.45, lat: 51.45 },
  { t: 'Pays-Bas', lon: 4.7, lat: 51.62 },
  { t: 'Allemagne', lon: 6.55, lat: 50.2 },
  { t: 'France', lon: 3.5, lat: 49.85 },
]

// petits points de « villages »
const DOTS = (() => {
  const out = []
  let s = 7
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 260; i++) out.push([2.6 + r() * 3.7, 49.55 + r() * 1.9])
  return out.map(([lo, la]) => proj(lo, la))
})()

const EASE = [0.65, 0, 0.35, 1]
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const lerp = (a, b, k) => a + (b - a) * k

export default function MapTour() {
  const { cities } = mapSection
  const n = cities.length
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const worldRef = useRef(null) // conteneur (porte la variable --s)
  const camRef = useRef(null) // <g> SVG qui reçoit le zoom : redessiné net à chaque image
  const pinRefs = useRef({}) // étiquettes HTML placées à la main (jamais agrandies → texte net)
  const portalRef = useRef(null)
  const ringRef = useRef(null)
  const veilRef = useRef(null) // voile qui passe d'une ville à l'autre
  const cam = useRef(null)
  const busyRef = useRef(false)
  const [open, setOpen] = useState(-1)
  const [hover, setHover] = useState(-1)
  const [seen, setSeen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const reduce = useRef(false)

  const pts = cities.map((c) => proj(c.lon, c.lat))
  // le trajet relie les villes d'ouest en est
  const routePath = 'M' + [...pts].sort((a, b) => a[0] - b[0]).map((p) => p.join(',')).join(' L')

  // ---------- caméra ----------
  const size = () => {
    const st = stageRef.current
    return st ? [st.clientWidth, st.clientHeight] : [window.innerWidth, window.innerHeight]
  }
  const overview = useCallback(() => {
    const [W, H] = size()
    const mob = W < 760
    const s0 = Math.min((mob ? W * 0.9 : W * 0.55) / WORLD_W, (mob ? H * 0.5 : H * 0.78) / WORLD_H) * 1.1
    return { x: CENTER[0], y: CENTER[1], s: s0, ax: mob ? W / 2 : W * 0.63, ay: mob ? H * 0.36 : H * 0.53 }
  }, [])
  const deep = (i) => {
    const [W, H] = size()
    const o = overview()
    return { x: pts[i][0], y: pts[i][1], s: o.s * 45, ax: W / 2, ay: H / 2 }
  }
  // Le zoom est appliqué à l'intérieur du SVG (et pas en CSS sur un bloc HTML) :
  // le navigateur redessine la carte en vectoriel à chaque image, donc pas de pixels.
  const render = () => {
    const w = worldRef.current
    const g = camRef.current
    const c = cam.current
    if (!w || !g || !c) return
    w.style.setProperty('--s', c.s)
    g.setAttribute('transform', `translate(${c.ax - c.x * c.s} ${c.ay - c.y * c.s}) scale(${c.s})`)
    const W = w.clientWidth
    for (const key in pinRefs.current) {
      const el = pinRefs.current[key]
      if (!el) continue
      let x = c.ax + (+el.dataset.x - c.x) * c.s
      const y = c.ay + (+el.dataset.y - c.y) * c.s
      // noms de pays : on les garde dans l'écran (petits téléphones)
      if (el.dataset.region && x > -200 && x < W + 200) {
        const half = (el.firstChild ? el.firstChild.offsetWidth : 80) / 2
        x = Math.min(W - half - 8, Math.max(half + 8, x))
      }
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
    }
  }
  // vol de la caméra (zoom interpolé en log, avec un « saut » optionnel au milieu)
  const fly = (to, duration, hop = 0) => {
    const from = { ...cam.current }
    if (reduce.current) {
      cam.current = to
      render()
      return Promise.resolve()
    }
    return new Promise((resolve) =>
      animate(0, 1, {
        duration,
        ease: EASE,
        onUpdate: (k) => {
          const ls = lerp(Math.log(from.s), Math.log(to.s), k) - hop * Math.sin(Math.PI * k)
          cam.current = {
            x: lerp(from.x, to.x, k),
            y: lerp(from.y, to.y, k),
            s: Math.exp(ls),
            ax: lerp(from.ax, to.ax, k),
            ay: lerp(from.ay, to.ay, k),
          }
          render()
        },
        onComplete: resolve,
      })
    )
  }

  // ---------- portail ----------
  const setPortal = (o) => {
    const p = portalRef.current
    const ring = ringRef.current
    const W = window.innerWidth
    const H = window.innerHeight
    const R = (Math.hypot(W, H) / 2 + 40) * Math.pow(o, 1.7)
    if (p) {
      p.style.visibility = o > 0.001 ? 'visible' : 'hidden'
      p.style.clipPath = o >= 0.999 ? 'none' : `circle(${R}px at ${W / 2}px ${H / 2}px)`
    }
    if (ring) {
      ring.style.opacity = o > 0.001 && o < 0.999 ? Math.min(1, 4 * o * (1 - o) + 0.2) : 0
      ring.style.width = ring.style.height = `${R * 2}px`
      ring.style.transform = `translate3d(${W / 2 - R}px, ${H / 2 - R}px, 0)`
    }
  }
  const portal = (from, to, duration) =>
    reduce.current
      ? (setPortal(to), Promise.resolve())
      : new Promise((resolve) => animate(from, to, { duration, ease: [0.7, 0, 0.3, 1], onUpdate: setPortal, onComplete: resolve }))

  const lock = (on) => {
    document.documentElement.classList.toggle('is-locked', on)
  }

  // ---------- actions ----------
  const enter = async (i) => {
    if (busyRef.current) return
    busyRef.current = true
    setHover(-1)
    // on cale d'abord la carte en plein écran
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY
    if (Math.abs(window.scrollY - top) > 4) {
      window.scrollTo({ top, behavior: reduce.current ? 'auto' : 'smooth' })
      const t0 = performance.now()
      while (Math.abs(window.scrollY - top) > 2 && performance.now() - t0 < 1200) await wait(30)
      window.scrollTo({ top, behavior: 'auto' })
    }
    lock(true)
    const flight = fly(deep(i), 1.5)
    await wait(reduce.current ? 0 : 1000)
    setOpen(i)
    await portal(0, 1, 0.9)
    await flight
    busyRef.current = false
  }

  // on recale la page sur la carte (évite un petit décalage au retour)
  const alignMap = () => {
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top, behavior: 'auto' })
  }

  const leave = async () => {
    if (busyRef.current) return
    busyRef.current = true
    await portal(1, 0, 0.75)
    setOpen(-1)
    lock(false)
    alignMap()
    await fly(overview(), 1.3)
    busyRef.current = false
  }

  // voile : 0 = transparent, 1 = couvre tout le chapitre
  const veil = (from, to, duration) => {
    const v = veilRef.current
    if (!v || reduce.current) {
      if (v) v.style.opacity = to
      return Promise.resolve()
    }
    v.style.pointerEvents = 'auto'
    return new Promise((resolve) =>
      animate(from, to, {
        duration,
        ease: [0.65, 0, 0.35, 1],
        onUpdate: (o) => (v.style.opacity = o),
        onComplete: () => {
          if (to === 0) v.style.pointerEvents = 'none'
          resolve()
        },
      })
    )
  }

  // passage DIRECT d'une ville à l'autre (sans repasser par la carte) :
  // fondu rapide, on change de ville, le titre de la nouvelle ville s'anime.
  const goTo = async (j) => {
    if (busyRef.current || open < 0 || j === open) return
    busyRef.current = true
    await veil(0, 1, 0.4)
    setOpen(j)
    cam.current = deep(j) // la carte est déjà prête derrière, pour « Fermer »
    render()
    await wait(60)
    await veil(1, 0, 0.6)
    busyRef.current = false
  }

  // après la dernière ville : on ressort et on continue la visite du site
  const finish = async () => {
    if (busyRef.current) return
    await leave()
    const nextSection = sectionRef.current?.nextElementSibling
    if (nextSection) nextSection.scrollIntoView({ behavior: reduce.current ? 'auto' : 'smooth', block: 'start' })
  }

  // ---------- effets ----------
  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onResize = () => {
      setMobile(window.innerWidth < 760)
      if (!busyRef.current) {
        cam.current = open >= 0 ? deep(open) : overview()
        render()
      }
    }
    if (!cam.current) cam.current = overview()
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (open < 0) return
      if (e.key === 'Escape') leave()
      // flèches ← → (et télécommandes de présentation) : ville précédente / suivante
      else if (e.key === 'ArrowRight') {
        e.preventDefault()
        open < n - 1 ? goTo(open + 1) : finish()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (open > 0) goTo(open - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 })
    if (sectionRef.current) io.observe(sectionRef.current)
    return () => {
      io.disconnect()
      lock(false)
    }
  }, [])

  // entrée 3D au scroll + inclinaison à la souris
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'start start'] })
  const enterTilt = useTransform(scrollYProgress, [0, 1], [38, 0])
  const enterScale = useTransform(scrollYProgress, [0, 1], [0.82, 1])
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [5, -5]), { stiffness: 80, damping: 18 })
  const ry = useSpring(useTransform(mx, [-1, 1], [-7, 7]), { stiffness: 80, damping: 18 })
  const rotateX = useTransform([enterTilt, rx], ([a, b]) => a + b)
  const onMove = (e) => {
    if (busyRef.current || open >= 0 || mobile) return
    const r = stageRef.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }
  const resetTilt = () => {
    mx.set(0)
    my.set(0)
  }

  const isLast = open === n - 1
  const next = open >= 0 && !isLast ? open + 1 : -1
  const prev = open > 0 ? open - 1 : -1

  return (
    <section className={seen ? 'map seen' : 'map'} ref={sectionRef} aria-label={mapSection.title} id="carte">
      <div className="map-stage" ref={stageRef} onMouseMove={onMove} onMouseLeave={resetTilt}>
        <div className="map-grid" aria-hidden="true" />

        <motion.div className="map-tilt" style={{ rotateX, rotateY: ry, scale: enterScale }}>
          <div className="map-world" ref={worldRef}>
            <svg className="map-svg" width="100%" height="100%" aria-hidden="true">
              <g ref={camRef}>
              <defs>
                <clipPath id="be-clip">
                  <path d={outlinePath} />
                </clipPath>
              </defs>
              <path d={outlinePath} className="map-land-shadow" />
              <path d={outlinePath} className="map-land-glow" />
              <path d={outlinePath} className="map-land" />
              <g clipPath="url(#be-clip)">
                {DOTS.map(([dx, dy], i) => (
                  <circle key={i} cx={dx} cy={dy} r="0.45" className="map-village" />
                ))}
              </g>
              {n > 1 && <path d={routePath} className="map-route glow" pathLength="1" />}
              {n > 1 && <path d={routePath} className="map-route" pathLength="1" />}
              </g>
            </svg>
            {LABELS.map((l) => {
              const [x, y] = proj(l.lon, l.lat)
              return (
                <span key={l.t} className="map-pin map-region" ref={(el) => (pinRefs.current['l' + l.t] = el)} data-x={x} data-y={y} data-region="1" aria-hidden="true">
                  <span className="map-pin-in">{l.t}</span>
                </span>
              )
            })}
            {cities.map((c, i) => (
              <span
                key={c.city}
                className={'map-pin city' + (i === hover ? ' on' : '')}
                ref={(el) => (pinRefs.current['c' + i] = el)}
                data-x={pts[i][0]}
                data-y={pts[i][1]}
                style={{ '--d': `${0.6 + i * 0.15}s` }}
              >
                <span className="map-pin-in">
                  <button
                    className="map-city-btn"
                    onClick={() => enter(i)}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(-1)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(-1)}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <i className="map-dot" />
                    <span className="map-name">
                      {c.city}
                      <small>{c.tradition}</small>
                    </span>
                  </button>
                </span>
              </span>
            ))}
          </div>
        </motion.div>

        <div className="map-side">
          <p className="hand map-hand">{mapSection.note}</p>
          <h2>{mapSection.title}</h2>
          <p className="sub">{mapSection.subtitle}</p>
          <ol className="map-list">
            {cities.map((c, i) => (
              <li key={c.city}>
                <button
                  className={i === hover ? 'on' : ''}
                  onClick={() => enter(i)}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(-1)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(-1)}
                >
                  <span className="ml-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ml-city">{c.city}</span>
                  <span className="ml-trad">{c.tradition}</span>
                  <svg className="ml-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* le portail plein écran + le chapitre de la ville */}
      <div className="portal-ring" ref={ringRef} aria-hidden="true" />
      <div className="portal" ref={portalRef} style={{ visibility: 'hidden' }}>
        {open >= 0 && (
          <CityChapter
            key={open}
            city={cities[open]}
            index={open}
            n={n}
            next={next >= 0 ? cities[next] : null}
            prev={prev >= 0 ? cities[prev] : null}
            mobile={mobile}
            onClose={leave}
            onNext={() => (next >= 0 ? goTo(next) : finish())}
            onPrev={() => prev >= 0 && goTo(prev)}
          />
        )}
        <div className="portal-veil" ref={veilRef} aria-hidden="true" />
      </div>
    </section>
  )
}
