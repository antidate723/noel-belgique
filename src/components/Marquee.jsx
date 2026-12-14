import { marquee } from '../content.js'

// Bande de mots-clés, statique
export default function Marquee() {
  return (
    <div className="keywords" aria-hidden="true">
      <ul>
        {marquee.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}
