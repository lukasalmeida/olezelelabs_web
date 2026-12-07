import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { api, type Project } from '../services/api'

export function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await api.projects.getAll()
        setProjects(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch projects')
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) {
    return (
      <section className="mx-auto max-w-container-max px-8 py-xl text-center">
        <div className="flex justify-center items-center py-xl">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
          <span className="sr-only">Carregando projetos...</span>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="mx-auto flex max-w-container-max flex-col items-center px-8 py-xl text-center">
        <h1 className="mb-sm text-display-lg-mobile font-display-lg md:text-display-lg">
          Erro ao carregar projetos
        </h1>
        <p className="mb-lg text-body-lg tracking-normal text-on-surface-variant">
          {error}
        </p>
      </section>
    )
  }

  return (
    <>
      <header className="mx-auto max-w-container-max px-8 py-xl text-center">
        <div className="mb-md inline-flex items-center rounded-full bg-primary/10 px-sm py-1 text-label-sm font-label-sm text-primary">
          <Icon name="star" className="mr-1 text-[14px]" />
          CASES DE SUCESSO
        </div>
        <h1 className="mb-sm text-display-lg-mobile font-display-lg text-on-surface md:text-display-lg">
          Nosso Portfólio
        </h1>
        <p className="mx-auto max-w-2xl text-body-lg font-body-lg tracking-normal text-on-surface-variant">
          Transformamos desafios complexos em soluções digitais elegantes. Explore nossos projetos mais
          recentes de engenharia de software e design de produtos.
        </p>
      </header>

      <section className="mx-auto max-w-container-max px-8 pb-xl lg:px-xl">
        <div className="grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              to={`/portfolio/${project.slug}`}
              className="project-card group overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  className="project-image h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  alt={`Interface do projeto ${project.name}`}
                  src={project.cardImage}
                />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full border border-outline-variant bg-white/90 px-sm py-1 text-label-sm font-label-sm text-on-surface backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-md">
                <h3 className="mb-xs text-headline-sm font-headline-sm text-on-surface">{project.name}</h3>
                <div className="mb-md flex flex-wrap gap-xs">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-surface-container px-2 py-0.5 text-label-sm font-label-sm text-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center text-label-md font-label-md text-primary group-hover:underline">
                  Ver Detalhes
                  <Icon name="arrow_forward" className="ml-1 text-[18px]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-inverse-surface px-8 py-xl text-surface-bright">
        <div className="pointer-events-none absolute top-0 left-0 h-full w-full opacity-10">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>
        <div className="relative z-10 mx-auto max-w-container-max text-center">
          <h2 className="mb-sm text-display-lg-mobile font-display-lg md:text-display-lg">
            Pronto para o Próximo Nível?
          </h2>
          <p className="mx-auto mb-lg max-w-2xl text-body-lg font-body-lg tracking-normal text-surface-variant">
            Temos a expertise técnica para transformar sua visão em realidade. Vamos construir o futuro
            do seu negócio hoje.
          </p>
          <Link
            to="/orcamento"
            className="inline-block rounded-lg bg-primary-container px-xl py-md text-headline-sm font-headline-sm text-on-primary-container transition-transform hover:scale-105"
          >
            Solicitar Projeto
          </Link>
        </div>
      </section>
    </>
  )
}
