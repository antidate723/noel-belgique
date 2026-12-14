import { useEffect, useRef } from 'react'

// Zăpadă fină pe canvas, lentă și discretă
export default function Snow({ count = 48 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const flakes = Array.from({ length: reduce ? 24 : count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.3 + 0.6,
      speed: Math.random() * 0.4 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }))

    const tick = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        if (!reduce) {
          f.y += f.speed * (0.5 + f.r * 0.45)
          f.x += Math.sin(t / 2200 + f.phase) * 0.2
        }
        if (f.y > h + 5) {
          f.y = -5
          f.x = Math.random() * w
        }
        if (f.x > w + 5) f.x = -5
        if (f.x < -5) f.x = w + 5
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(239,233,222,${0.18 + f.r * 0.12})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [count])

  return <canvas ref={ref} className="snow" aria-hidden="true" />
}
