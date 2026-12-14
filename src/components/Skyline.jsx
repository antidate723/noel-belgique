// Siluetă de oraș cu case în trepte (stil flamand, ca pe Grand-Place)
// și ferestre luminate care pâlpâie.
const houses = [
  { x: 0, w: 90, h: 150, type: 'step' },
  { x: 90, w: 70, h: 190, type: 'bell' },
  { x: 160, w: 100, h: 140, type: 'step' },
  { x: 260, w: 60, h: 230, type: 'tower' }, // turnul primăriei
  { x: 320, w: 110, h: 160, type: 'step' },
  { x: 430, w: 80, h: 200, type: 'bell' },
  { x: 510, w: 90, h: 140, type: 'step' },
  { x: 600, w: 100, h: 180, type: 'step' },
  { x: 700, w: 70, h: 210, type: 'bell' },
  { x: 770, w: 110, h: 150, type: 'step' },
  { x: 880, w: 90, h: 190, type: 'step' },
  { x: 970, w: 80, h: 160, type: 'bell' },
  { x: 1050, w: 150, h: 140, type: 'step' },
]

export function roof(h, w, type) {
  const top = -h
  if (type === 'tower') return `M0,0 L0,${top + 70} L${w / 2},${top} L${w},${top + 70} L${w},0 Z`
  if (type === 'bell')
    return `M0,0 L0,${top + 30} Q${w / 2},${top - 30} ${w},${top + 30} L${w},0 Z`
  // trepte
  const s = w / 5
  return `M0,0 L0,${top + 50} L${s},${top + 50} L${s},${top + 32} L${s * 2},${top + 32} L${s * 2},${top + 14} L${
    s * 3
  },${top + 14} L${s * 3},${top + 32} L${s * 4},${top + 32} L${s * 4},${top + 50} L${w},${top + 50} L${w},0 Z`
}

export default function Skyline() {
  return (
    <svg className="skyline" viewBox="0 -240 1200 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {houses.map((b, i) => {
        const cols = Math.max(2, Math.floor(b.w / 28))
        const rows = Math.floor((b.h - 70) / 38)
        const windows = []
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            const seed = (i * 7 + r * 3 + c * 5) % 11
            windows.push({
              x: 10 + c * ((b.w - 20) / cols) + 2,
              y: -b.h + 76 + r * 38,
              on: seed % 3 !== 0,
              d: (seed * 0.37) % 4,
            })
          }
        return (
          <g key={i} transform={`translate(${b.x},0)`}>
            <path d={roof(b.h, b.w, b.type)} fill="var(--bg)" />
            {windows.map((wd, k) =>
              wd.on ? (
                <rect
                  key={k}
                  x={wd.x}
                  y={wd.y}
                  width="10"
                  height="16"
                  rx="1"
                  className="win"
                />
              ) : null
            )}
          </g>
        )
      })}
    </svg>
  )
}
