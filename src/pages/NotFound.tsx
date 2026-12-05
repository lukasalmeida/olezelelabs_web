import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="mx-auto flex max-w-container-max flex-col items-center px-8 py-xl text-center">
      <span className="mb-md text-display-lg font-display-lg text-primary">404</span>
      <h1 className="mb-sm text-headline-md font-headline-md">Página não encontrada</h1>
      <p className="mb-lg text-body-lg tracking-normal text-on-surface-variant">
        O endereço que você tentou acessar não existe.
      </p>
      <Link
        to="/"
        className="rounded-lg bg-primary px-md py-sm text-label-md font-label-md text-on-primary transition-all hover:shadow-lg"
      >
        Voltar para a Home
      </Link>
    </section>
  )
}
