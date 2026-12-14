// Barre de navigation : se cache quand on descend, revient quand on remonte.
// Le bouton « FR → RO » (mode debug) traduit tout le site en roumain.
// Il apparaît seulement avec « npm run dev », ou en ajoutant ?debug à l'adresse.
// Avec « npm run build » (la version finale), il disparaît tout seul.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav } from '../content.js'
import { disableRo, enableRo } from '../debug/translate.js'

const DEBUG = import.meta.env.DEV || /[?&]debug\b/.test(window.location.search)
const KEY = 'debug-ro-on'

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [top, setTop] = useState(true)
  const [ro, setRo] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setTop(y < 40)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160)
        last = y
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggle = async (next = !ro) => {
    setError('')
    if (!next) {
      disableRo()
      setRo(false)
      try {
        localStorage.removeItem(KEY)
      } catch {
        /* rien */
      }
      return
    }
    setLoading(true)
    setRo(true)
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      /* rien */
    }
    try {
      await enableRo(() => setError('Traducerea nu merge (internet?)'))
    } catch {
      setError('Traducerea nu merge (internet?)')
    }
    setLoading(false)
  }

  // garde le mode roumain après un rechargement (pratique pendant qu'on écrit le texte)
  useEffect(() => {
    let on = false
    try {
      on = localStorage.getItem(KEY) === '1'
    } catch {
      /* rien */
    }
    if (DEBUG && on) setTimeout(() => toggle(true), 600)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <header className={'nav' + (hidden ? ' nav-hidden' : '') + (top ? ' nav-top' : '')}>
      <div className="nav-in">
        <a href="#top" className="nav-brand">
          <span className="nav-flag" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {nav.brand}
        </a>
        <nav className="nav-links" aria-label="Sections">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        {DEBUG && (
          <div className="nav-debug" data-no-translate>
            <AnimatePresence>
              {error && (
                <motion.span className="nav-err" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                  {error}
                </motion.span>
              )}
            </AnimatePresence>
            <button
              className={'nav-ro' + (ro ? ' on' : '')}
              onClick={() => toggle()}
              aria-pressed={ro}
              title="Mod debug : traduce tot site-ul în română (nu se vede în versiunea finală)"
            >
              <span className="nav-ro-badge">debug</span>
              <span className="nav-ro-lang">
                <b className={ro ? '' : 'cur'}>FR</b>
                <span className="nav-ro-track">
                  <motion.i layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} style={{ marginLeft: ro ? 'auto' : 0 }} />
                </span>
                <b className={ro ? 'cur' : ''}>RO</b>
              </span>
              {loading && <span className="nav-spin" aria-label="Se traduce" />}
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
