import { Link, useLocation } from 'react-router-dom'

const sectionLinks = [
  { label: 'Serviços', section: 'servicos' },
  { label: 'Skills', section: 'skills' },
  { label: 'Sobre', section: 'sobre' },
]

export function Header() {
  const { pathname, hash } = useLocation()
  const isHome = pathname === '/'
  const isPortfolio = pathname.startsWith('/portfolio')

  const linkClass = (active: boolean) =>
    active
      ? 'border-b-2 border-primary pb-1 font-bold text-primary transition-colors duration-200'
      : 'font-medium text-on-surface-variant transition-colors duration-200 hover:text-primary'

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/30 bg-surface/80 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-container-max items-center justify-between px-8 py-4 lg:px-xl">
        <Link
          to="/"
          className="flex items-center gap-2 text-headline-sm font-headline-sm font-bold text-on-surface"
        >
          <img
            className="h-8 w-8"
            alt="Olezele Labs"
            src="/images/olezele-logo.png"
          />
          Olezele Labs
        </Link>
        <div className="hidden items-center gap-md md:flex">
          <Link to="/" className={linkClass(isHome && hash === '')}>
            Home
          </Link>
          {sectionLinks.map((link) => (
            <Link
              key={link.section}
              to={`/#${link.section}`}
              className={linkClass(isHome && hash === `#${link.section}`)}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/portfolio" className={linkClass(isPortfolio)}>
            Portfólio
          </Link>
          <Link to="/#contato" className={linkClass(isHome && hash === '#contato')}>
            Contato
          </Link>
        </div>
        <Link
          to="/orcamento"
          className="rounded-lg bg-primary px-6 py-2.5 text-label-md font-label-md font-semibold text-on-primary shadow-lg shadow-primary/20 transition-all active:scale-95"
        >
          Solicitar Orçamento
        </Link>
      </nav>
    </header>
  )
}
