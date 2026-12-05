import { useState, type FormEvent } from 'react'
import './App.css'

const socialLinks = [
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Instagram', href: '#' },
]

function App() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim()) {
      return
    }

    setEmail('')
    setSubscribed(true)
  }

  return (
    <div className="landing">
      <div className="grid-backdrop" aria-hidden="true" />

      <div className="cluster-layer" aria-hidden="true">
        <div className="cluster cluster-left">
          <div className="cluster-left-top">
            <span className="cluster-bar" />
            <span className="cluster-dot" />
          </div>
          <div className="cluster-lines">
            <span className="cluster-line cluster-line-lg" />
            <span className="cluster-line cluster-line-sm" />
            <span className="cluster-panel" />
          </div>
        </div>

        <div className="cluster cluster-right">
          <div className="cluster-grid">
            <span className="cluster-tile" />
            <span className="cluster-tile cluster-tile-accent" />
            <span className="cluster-tile" />
          </div>
          <div className="cluster-meta">
            <div className="cluster-status">
              <span className="cluster-status-dot" />
              <span className="cluster-line cluster-line-md" />
            </div>
            <span className="cluster-line" />
            <span className="cluster-line cluster-line-two-thirds" />
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Olezele Labs — página inicial">
            <span className="brand-mark">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="currentColor" />
                <rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" opacity="0.5" />
                <rect x="2" y="9" width="5" height="5" rx="1" fill="currentColor" opacity="0.5" />
                <rect x="9" y="9" width="5" height="5" rx="1" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-name">Olezele Labs</span>
          </a>
          <span className="top-meta">Em breve · 2026</span>
        </div>
      </header>

      <main className="hero">
        <div className="hero-inner">
          <span className="badge">
            <span className="badge-dot" aria-hidden="true" />
            EM BREVE
          </span>
          <h1 className="hero-title">Software sob medida está chegando.</h1>
          <p className="hero-copy">
            A Olezele Labs está construindo uma nova experiência digital para impulsionar produtos SaaS de alta
            performance. Em breve estaremos no ar.
          </p>
          <form className="notify-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="email-input">
              Seu e-mail
            </label>
            <input
              className="notify-input"
              id="email-input"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button className="notify-button" type="submit">
              Avise-me
            </button>
          </form>
          <p className={`form-hint${subscribed ? ' is-success' : ''}`} aria-live="polite">
            {subscribed
              ? 'Obrigado! Você receberá nosso aviso em breve.'
              : 'Sem spam. Apenas um aviso quando estivermos no ar.'}
          </p>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">© 2026 Olezele Labs</p>
          <nav className="social-links" aria-label="Redes sociais">
            {socialLinks.map((link, index) => (
              <span className="social-item" key={link.label}>
                {index > 0 && <span aria-hidden="true">·</span>}
                <a href={link.href}>{link.label}</a>
              </span>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default App
