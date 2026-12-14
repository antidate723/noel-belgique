// MODE DEBUG : traduit tout le texte visible du français vers le roumain,
// pour vérifier ce que dit chaque texte. Ne modifie PAS content.js :
// on remplace seulement le texte affiché, et on remet le français quand on désactive.
// Les traductions sont gardées dans le navigateur (localStorage) pour aller plus vite.

const CACHE_KEY = 'debug-ro-cache-v1'
const ENDPOINT = 'https://translate.googleapis.com/translate_a/t?client=gtx&sl=fr&tl=ro'
const SKIP = new Set(['SCRIPT', 'STYLE', 'CODE', 'NOSCRIPT', 'TEXTAREA'])

let cache = {}
try {
  cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}')
} catch {
  cache = {}
}
const saveCache = () => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache))
  } catch {
    /* rien */
  }
}

const originals = new Map() // nœud texte → texte français d'origine
const shown = new Map() // nœud texte → texte roumain affiché
let observer = null
let active = false
let pending = new Set()
let timer = null

function eligible(node) {
  const p = node.parentElement
  if (!p || SKIP.has(p.tagName) || p.closest('[data-no-translate]')) return false
  const t = node.nodeValue.trim()
  return t.length >= 2 && /\p{L}{2}/u.test(t)
}

function collect(root, into) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (eligible(root)) into.add(root)
    return
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let n
  while ((n = walker.nextNode())) if (eligible(n)) into.add(n)
}

async function fetchBatch(texts) {
  const q = texts.map((t) => '&q=' + encodeURIComponent(t)).join('')
  const r = await fetch(ENDPOINT + q)
  if (!r.ok) throw new Error('HTTP ' + r.status)
  const data = await r.json()
  // réponse : ["trad1", "trad2"] (ou [["trad", "fr"], ...] selon les cas)
  return data.map((d) => (Array.isArray(d) ? d[0] : d))
}

async function translateMissing(texts) {
  const missing = [...new Set(texts)].filter((t) => !(t in cache))
  // paquets d'environ 1800 caractères pour garder une URL courte
  let batch = []
  let len = 0
  const batches = []
  for (const t of missing) {
    const l = encodeURIComponent(t).length
    if (batch.length && len + l > 1800) {
      batches.push(batch)
      batch = []
      len = 0
    }
    batch.push(t)
    len += l
  }
  if (batch.length) batches.push(batch)
  // tous les paquets en même temps
  await Promise.all(
    batches.map(async (b) => {
      const res = await fetchBatch(b)
      b.forEach((t, i) => (cache[t] = res[i] || t))
    })
  )
  if (batches.length) saveCache()
}

async function process(nodes) {
  const list = [...nodes].filter((n) => n.isConnected)
  // un nœud déjà traduit qui n'a pas changé → rien à faire
  const todo = list.filter((n) => shown.get(n) !== n.nodeValue)
  if (!todo.length) return
  await translateMissing(todo.map((n) => n.nodeValue.trim()))
  if (!active) return
  for (const n of todo) {
    if (!n.isConnected) continue
    const fr = n.nodeValue
    const t = fr.trim()
    const ro = cache[t]
    if (!ro || ro === t) continue
    originals.set(n, fr)
    const lead = fr.match(/^\s*/)[0]
    const tail = fr.match(/\s*$/)[0]
    const out = lead + ro + tail
    shown.set(n, out)
    n.nodeValue = out
    const p = n.parentElement
    if (p) {
      p.setAttribute('data-ro', '')
      if (!p.hasAttribute('title') || p.hasAttribute('data-ro-title')) {
        p.setAttribute('title', 'FR : ' + t)
        p.setAttribute('data-ro-title', '')
      }
    }
  }
}

function schedule(onError) {
  clearTimeout(timer)
  timer = setTimeout(() => {
    const nodes = pending
    pending = new Set()
    process(nodes).catch(onError)
  }, 150)
}

export async function enableRo(onError = () => {}) {
  active = true
  const nodes = new Set()
  collect(document.body, nodes)
  await process(nodes)
  observer = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'characterData') {
        const n = m.target
        // c'est nous qui venons d'écrire ce texte → on ignore
        if (shown.get(n) === n.nodeValue) continue
        shown.delete(n)
        if (eligible(n)) pending.add(n)
      } else m.addedNodes.forEach((n) => collect(n, pending))
    }
    if (pending.size) schedule(onError)
  })
  observer.observe(document.body, { subtree: true, childList: true, characterData: true })
}

export function disableRo() {
  active = false
  clearTimeout(timer)
  pending = new Set()
  if (observer) observer.disconnect()
  observer = null
  for (const [n, fr] of originals) {
    if (n.isConnected && shown.get(n) === n.nodeValue) n.nodeValue = fr
  }
  originals.clear()
  shown.clear()
  document.querySelectorAll('[data-ro]').forEach((el) => {
    el.removeAttribute('data-ro')
    if (el.hasAttribute('data-ro-title')) {
      el.removeAttribute('title')
      el.removeAttribute('data-ro-title')
    }
  })
}
