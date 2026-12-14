// Scène illustrée d'une ville (plein écran) : ciel, maisons, monument, marché.
// Chaque calque bouge à sa propre vitesse (parallax) grâce aux variables CSS
// --o (ouverture du portail, 0 → 1) et --t (progression dans la ville, 0 → 1).
import { forwardRef, memo } from 'react'
import { roof } from './Skyline.jsx'

// petit générateur pseudo-aléatoire, pour que la scène soit toujours la même
function rng(seed) {
  let s = (seed * 9301 + 49297) % 233280 || 1
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

// Couleurs du ciel pour chaque type de scène
const SKIES = {
  tree: ['#0b1024', '#2a2147', '#5a3a4a'],
  castle: ['#071419', '#14323a', '#3c4a44'],
  belfry: ['#0c0f22', '#1d2550', '#4b3d5c'],
  wheel: ['#140b1a', '#3a1d33', '#6b3a3a'],
}

const VB_W = 1600
const VB_H = 900

function Layer({ py, pk, pm, children, className = '', mobile }) {
  return (
    <div className={'cs-layer ' + className} style={{ '--py': py, '--pk': pk, '--pm': pm }}>
      <svg
        viewBox={mobile ? '760 0 840 900' : `0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMax slice"
        width="100%"
        height="100%"
      >
        {children}
      </svg>
    </div>
  )
}

function Stars({ seed }) {
  const r = rng(seed)
  const stars = Array.from({ length: 90 }, () => ({ x: r() * VB_W, y: r() * 520, s: r() * 1.7 + 0.4, d: r() * 5 }))
  return (
    <g>
      {stars.map((st, i) => (
        <circle key={i} cx={st.x} cy={st.y} r={st.s} className="cs-star" style={{ animationDelay: `${st.d}s` }} />
      ))}
      {/* lune en croissant : un disque dont on « découpe » un second disque (masque) */}
      <defs>
        <radialGradient id={`moon-glow-${seed}`}>
          <stop offset="0.35" stopColor="#f3e7c9" stopOpacity="0.28" />
          <stop offset="1" stopColor="#f3e7c9" stopOpacity="0" />
        </radialGradient>
        <mask id={`moon-${seed}`} maskUnits="userSpaceOnUse" x="1300" y="20" width="240" height="240">
          <rect x="1300" y="20" width="240" height="240" fill="#fff" />
          <circle cx="1446" cy="126" r="42" fill="#000" />
        </mask>
      </defs>
      <circle cx="1420" cy="140" r="120" fill={`url(#moon-glow-${seed})`} />
      <circle cx="1420" cy="140" r="46" className="cs-moon" mask={`url(#moon-${seed})`} />
    </g>
  )
}

function FarHouses({ seed }) {
  const r = rng(seed + 7)
  const out = []
  let x = -30
  let i = 0
  while (x < VB_W + 30) {
    const w = 70 + Math.floor(r() * 70)
    const h = 130 + Math.floor(r() * 150)
    const type = ['step', 'bell', 'step', 'step'][Math.floor(r() * 4)]
    const wins = []
    const cols = Math.max(2, Math.floor(w / 30))
    const rows = Math.max(1, Math.floor((h - 70) / 40))
    for (let a = 0; a < rows; a++)
      for (let b = 0; b < cols; b++) if (r() > 0.45) wins.push([10 + b * ((w - 20) / cols) + 3, -h + 74 + a * 40])
    out.push(
      <g key={i++} transform={`translate(${x},800)`}>
        <path d={roof(h, w, type)} className="cs-far" />
        {wins.map(([wx, wy], k) => (
          <rect key={k} x={wx} y={wy} width="9" height="14" rx="1" className="cs-win" style={{ animationDelay: `${(k * 0.7) % 6}s` }} />
        ))}
      </g>
    )
    x += w
  }
  return <g>{out}</g>
}

// Guirlande lumineuse entre deux points
function Garland({ x0, y0, x1, y1, sag = 60, n = 16, delay = 0 }) {
  const cx = (x0 + x1) / 2
  const cy = Math.max(y0, y1) + sag
  const bulbs = []
  for (let i = 1; i < n; i++) {
    const t = i / n
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1
    bulbs.push(
      <circle key={i} cx={x} cy={y} r="5" className={i % 3 === 0 ? 'cs-bulb red' : 'cs-bulb'} style={{ animationDelay: `${delay + i * 0.13}s` }} />
    )
  }
  return (
    <g>
      <path d={`M${x0},${y0} Q${cx},${cy} ${x1},${y1}`} className="cs-wire" />
      {bulbs}
    </g>
  )
}

/* ---------------- monuments ---------------- */

// Bruxelles : tour de l'Hôtel de Ville + grand sapin de la Grand-Place
function TreeScene() {
  const tiers = [
    [1000, 820, 260, 170],
    [1000, 690, 210, 150],
    [1000, 570, 160, 130],
    [1000, 460, 110, 110],
  ]
  const lights = []
  for (let i = 0; i < 46; i++) {
    const t = i / 46
    const y = 370 + t * 430
    const half = 30 + t * 230
    const x = 1000 + Math.sin(t * 22) * half * 0.85
    lights.push(<circle key={i} cx={x} cy={y} r="6" className={i % 4 === 0 ? 'cs-bulb red' : 'cs-bulb'} style={{ animationDelay: `${i * 0.11}s` }} />)
  }
  return (
    <g>
      {/* tour gothique */}
      <path className="cs-mid" d="M1290,820 L1290,420 L1300,400 L1300,300 L1312,280 L1312,200 L1325,120 L1330,40 L1335,120 L1348,200 L1348,280 L1360,300 L1360,400 L1370,420 L1370,820 Z" />
      <path className="cs-mid" d="M1180,820 L1180,520 L1210,490 L1240,520 L1260,490 L1290,520 L1290,820 Z M1370,820 L1370,520 L1400,490 L1430,520 L1460,490 L1480,520 L1480,820 Z" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <rect key={k} x={1194 + (k % 3) * 30 + (k > 2 ? 190 : 0)} y="560" width="14" height="40" rx="7" className="cs-win" />
      ))}
      <rect x="1320" y="300" width="20" height="30" rx="10" className="cs-win" />
      {/* sapin */}
      <rect x="985" y="800" width="30" height="40" className="cs-trunk" />
      {tiers.map(([x, y, w, h], i) => (
        <path key={i} className="cs-tree" d={`M${x - w},${y} L${x},${y - h} L${x + w},${y} Z`} />
      ))}
      {lights}
      <g className="cs-topstar">
        <circle cx="1000" cy="345" r="40" className="cs-glow" />
        <path d="M1000,318 L1008,338 L1029,339 L1012,352 L1018,373 L1000,361 L982,373 L988,352 L971,339 L992,338 Z" className="cs-star-top" />
      </g>
    </g>
  )
}

// Gand : le château des Comtes (Gravensteen) + les trois tours
function CastleScene() {
  const cren = (x0, x1, y, step = 24) => {
    let d = `M${x0},${y}`
    for (let x = x0; x < x1; x += step) d += ` L${x},${y - 18} L${x + step / 2},${y - 18} L${x + step / 2},${y} L${x + step},${y}`
    return d
  }
  return (
    <g>
      {/* trois tours au loin */}
      <path className="cs-far2" d="M820,800 L820,330 L840,300 L840,200 L850,150 L860,200 L860,300 L880,330 L880,800 Z" />
      <path className="cs-far2" d="M900,800 L900,360 L915,340 L915,230 L930,170 L945,230 L945,340 L960,360 L960,800 Z" />
      <path className="cs-far2" d="M1480,800 L1480,380 L1500,350 L1500,260 L1515,210 L1530,260 L1530,350 L1550,380 L1550,800 Z" />
      {/* murailles */}
      <path className="cs-mid" d={`${cren(980, 1460, 620)} L1460,820 L980,820 Z`} />
      {/* donjon */}
      <path className="cs-mid" d={`${cren(1130, 1310, 420, 20)} L1310,620 L1130,620 Z`} />
      {/* tourelles rondes */}
      {[990, 1450, 1140, 1300].map((x, i) => (
        <g key={i}>
          <rect x={x - 22} y={i < 2 ? 560 : 380} width="44" height={i < 2 ? 260 : 60} className="cs-mid" />
          <path className="cs-mid" d={`M${x - 28},${i < 2 ? 560 : 380} L${x},${i < 2 ? 500 : 320} L${x + 28},${i < 2 ? 560 : 380} Z`} />
        </g>
      ))}
      {/* porte + fenêtres */}
      <path className="cs-door" d="M1190,820 L1190,740 Q1220,700 1250,740 L1250,820 Z" />
      {[1160, 1200, 1240, 1280].map((x) => (
        <rect key={x} x={x} y="470" width="12" height="26" rx="6" className="cs-win" />
      ))}
      {[1030, 1080, 1360, 1410].map((x) => (
        <rect key={x} x={x} y="680" width="12" height="22" rx="6" className="cs-win" />
      ))}
      {/* drapeau */}
      <path d="M1220,420 L1220,330" className="cs-wire" />
      <path d="M1220,332 L1262,342 L1220,354 Z" className="cs-flag" />
    </g>
  )
}

// Bruges : le Beffroi + canal avec reflet
function BelfryScene() {
  const tower = (
    <g>
      <path className="cs-mid" d="M1080,800 L1080,420 L1250,420 L1250,800 Z" />
      <path className="cs-mid" d="M1095,420 L1095,280 L1235,280 L1235,420 Z" />
      <path className="cs-mid" d="M1115,280 L1115,170 L1140,150 L1190,150 L1215,170 L1215,280 Z" />
      <path className="cs-mid" d="M1140,150 L1165,70 L1190,150 Z" />
      {[1080, 1250, 1095, 1235].map((x, i) => (
        <path key={i} className="cs-mid" d={`M${x - 10},${i < 2 ? 420 : 280} L${x},${i < 2 ? 385 : 250} L${x + 10},${i < 2 ? 420 : 280} Z`} />
      ))}
      <circle cx="1165" cy="350" r="34" className="cs-clock" />
      <path d="M1165,350 L1165,326 M1165,350 L1182,358" className="cs-hands" />
      {[1110, 1150, 1190, 1225].map((x) => (
        <rect key={x} x={x - 6} y="480" width="12" height="40" rx="6" className="cs-win" />
      ))}
      <rect x="1155" y="200" width="20" height="40" rx="10" className="cs-win" />
      {/* maisons au bord du canal */}
      {[[860, 110, 220], [970, 110, 170], [1260, 100, 200], [1360, 120, 240], [1480, 120, 180]].map(([x, w, h], i) => (
        <g key={i} transform={`translate(${x},800)`}>
          <path className="cs-mid2" d={roof(h, w, 'step')} />
          <rect x={w / 2 - 8} y={-h + 80} width="16" height="22" rx="2" className="cs-win" />
        </g>
      ))}
    </g>
  )
  return (
    <g transform="translate(0,-70)">
      {tower}
      {/* canal */}
      <rect x="0" y="800" width="1600" height="100" className="cs-water" />
      <g transform="translate(0,1600) scale(1,-1)" className="cs-reflect">
        {tower}
      </g>
      {[0, 1, 2, 3, 4].map((k) => (
        <path key={k} className="cs-ripple" d={`M${900 + k * 120},${825 + k * 14} l70,0`} style={{ animationDelay: `${k * 0.6}s` }} />
      ))}
      {/* pont */}
      <path className="cs-bridge" d="M620,800 L620,770 L900,770 L900,800 L860,800 Q760,710 660,800 Z" />
    </g>
  )
}

// Liège : grande roue + chalets du Village de Noël
function WheelScene() {
  const cx = 1150
  const cy = 470
  const R = 250
  const spokes = []
  const cabins = []
  const rim = []
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    const x = cx + Math.cos(a) * R
    const y = cy + Math.sin(a) * R
    spokes.push(<path key={i} d={`M${cx},${cy} L${x},${y}`} className="cs-spoke" />)
    rim.push(<circle key={i} cx={x} cy={y} r="5" className={i % 2 ? 'cs-bulb red' : 'cs-bulb'} style={{ animationDelay: `${i * 0.15}s` }} />)
    if (i % 2 === 0) cabins.push({ x, y })
  }
  return (
    <g>
      <path className="cs-mid" d={`M${cx - 170},820 L${cx},${cy} L${cx + 170},820 L${cx + 150},820 L${cx},${cy + 40} L${cx - 150},820 Z`} />
      <g className="cs-wheel" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle cx={cx} cy={cy} r={R} className="cs-rim" />
        <circle cx={cx} cy={cy} r={R - 18} className="cs-rim thin" />
        {spokes}
        {rim}
      </g>
      {/* les cabines restent droites : elles tournent avec la roue mais en sens inverse */}
      <g className="cs-wheel" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {cabins.map((c, i) => (
          <g key={i} className="cs-cabin" style={{ transformOrigin: `${c.x}px ${c.y}px` }}>
            <path d={`M${c.x},${c.y} L${c.x},${c.y + 12}`} className="cs-spoke" />
            <rect x={c.x - 18} y={c.y + 12} width="36" height="28" rx="6" className="cs-cabin-box" />
            <rect x={c.x - 11} y={c.y + 18} width="22" height="10" rx="2" className="cs-win" />
          </g>
        ))}
      </g>
      <circle cx={cx} cy={cy} r="16" className="cs-hub" />
      {/* cathédrale au loin */}
      <path className="cs-far2" d="M780,800 L780,420 L800,400 L800,330 L820,300 L840,330 L840,400 L860,420 L860,800 Z" />
    </g>
  )
}

const LANDMARKS = { tree: TreeScene, castle: CastleScene, belfry: BelfryScene, wheel: WheelScene }

function Market({ seed }) {
  const r = rng(seed + 31)
  const xs = [-40, 180, 400, 1380, 1560]
  return (
    <g>
      {xs.map((x, i) => {
        const w = 170 + Math.floor(r() * 30)
        return (
          <g key={i} transform={`translate(${x},880)`}>
            <rect x="0" y="-110" width={w} height="110" className="cs-chalet" />
            <path d={`M-14,-106 L${w / 2},-170 L${w + 14},-106 Z`} className="cs-chalet-roof" />
            <path d={`M-14,-108 L${w / 2},-172 L${w + 14},-108`} className="cs-snowcap" />
            <rect x="18" y="-88" width={w - 36} height="50" rx="3" className="cs-counter" />
            {Array.from({ length: Math.floor((w - 36) / 22) }, (_, k) => (
              <path key={k} d={`M${18 + k * 22},-88 l22,0 l0,12 q-11,10 -22,0 Z`} className={k % 2 ? 'cs-awning a' : 'cs-awning b'} />
            ))}
          </g>
        )
      })}
      <Garland x0={-20} y0={640} x1={560} y1={620} sag={70} n={22} />
      <Garland x0={1340} y0={620} x1={1640} y1={650} sag={60} n={14} delay={0.7} />
      <path className="cs-ground" d="M0,872 Q200,856 400,868 T800,864 T1200,870 T1600,860 L1600,900 L0,900 Z" />
    </g>
  )
}

const CityScene = forwardRef(function CityScene({ kind, index, mobile, visible = false }, ref) {
  const k = LANDMARKS[kind] ? kind : Object.keys(LANDMARKS)[index % 4]
  const Landmark = LANDMARKS[k]
  const sky = SKIES[k]
  return (
    <div
      ref={ref}
      className="cs"
      style={{ '--sky1': sky[0], '--sky2': sky[1], '--sky3': sky[2], visibility: visible ? 'visible' : 'hidden' }}
      aria-hidden="true"
    >
      <div className="cs-layer cs-sky" style={{ '--py': 20, '--pk': 0.15, '--pm': 4 }} />
      <Layer py={30} pk={0.2} pm={6} mobile={mobile}>
        <Stars seed={index + 1} />
      </Layer>
      <Layer py={60} pk={0.45} pm={12} mobile={mobile}>
        <FarHouses seed={index + 3} />
      </Layer>
      <Layer py={110} pk={0.8} pm={22} mobile={mobile}>
        <Landmark />
      </Layer>
      <Layer py={180} pk={1.3} pm={40} mobile={mobile} className="cs-near">
        <Market seed={index + 5} />
      </Layer>
      <div className="cs-fog" />
    </div>
  )
})

export default memo(CityScene)
