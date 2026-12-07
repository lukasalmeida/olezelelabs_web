import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Serviços', to: '/#servicos' },
  { label: 'Portfólio', to: '/portfolio' },
  { label: 'Contato', to: '/#contato' },
]

const social = [
  { label: 'Site', icon: 'public', href: 'https://olezele.com' },
  { label: 'E-mail', icon: 'alternate_email', href: 'mailto:contato@olezelelabs.com.br' },
  { label: 'GitHub', icon: 'terminal', href: 'https://github.com/olezelelabs/' },
]

const currentYear = new Date().getFullYear()

export function Footer() {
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
    <footer className="border-t border-outline-variant/10 bg-inverse-surface">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-md px-8 py-xl md:grid-cols-4 lg:px-xl">
        <div className="space-y-4 md:col-span-1">
          <Link
            to="/"
            className="flex items-center gap-2 text-headline-sm font-headline-sm font-bold text-surface-bright"
          >
            <img
              className="h-8 w-8"
              alt="Olezele Labs"
              src="/images/olezele-logo.png"
            />
            Olezele Labs
          </Link>
          <p className="text-body-md text-surface-variant">
            Engineering excellence for the next generation of SaaS.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-primary-fixed">Links Rápidos</h4>
          <div className="flex flex-col gap-2">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-label-sm text-surface-variant transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-primary-fixed">Legal</h4>
          <div className="flex flex-col gap-2">
            <a href="#" className="text-label-sm text-surface-variant transition-colors hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="text-label-sm text-surface-variant transition-colors hover:text-primary">
              Terms of Service
            </a>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-primary-fixed">Newsletter</h4>
          <form className="flex gap-2" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">
              Seu e-mail
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Seu e-mail"
              required
              className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-white/60 focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              aria-label="Assinar newsletter"
              className="rounded-lg bg-primary px-4 py-2 transition-colors hover:bg-primary-container"
            >
              <Icon name="send" className="text-sm text-white" />
            </button>
          </form>
          <p className="text-label-sm text-surface-variant/80" aria-live="polite">
            {subscribed ? 'Inscrição confirmada. Obrigado!' : 'Receba novidades e conteúdos técnicos.'}
          </p>
          <div className="flex gap-sm">
            {social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="text-surface-variant transition-colors hover:text-primary-container"
              >
                <Icon name={item.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-container-max border-t border-white/5 px-8 py-8 text-center lg:px-xl">
        <p className="text-label-sm text-surface-variant">
          © {currentYear} Olezele Labs. Engineering excellence for the next generation of SaaS.
        </p>
      </div>
    </footer>
  )
}
