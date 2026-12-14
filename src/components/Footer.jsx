import { footer } from '../content.js'

// "Joyeux Noël" dans les trois langues de la Belgique, statique
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <ul className="greetings" lang="mul">
          {footer.greetings.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <div className="flag-rule" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className="credits">{footer.credits}</p>
      </div>
    </footer>
  )
}
