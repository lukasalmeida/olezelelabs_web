import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { api, type Project } from '../services/api'

export function ProjectDetails() {
  const { slug } = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return

    async function fetchProject() {
      try {
        const data = await api.projects.getBySlug(slug as string)
        setProject(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch project')
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [slug])

  if (loading) {
    return (
      <section className="mx-auto flex max-w-container-max flex-col items-center px-8 py-xl text-center">
        <div className="flex justify-center items-center py-xl">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
          <span className="sr-only">Carregando projeto...</span>
        </div>
      </section>
    )
  }

  if (error || !project) {
    return (
      <section className="mx-auto flex max-w-container-max flex-col items-center px-8 py-xl text-center">
        <h1 className="mb-sm text-display-lg-mobile font-display-lg md:text-display-lg">
          Projeto não encontrado
        </h1>
        <p className="mb-lg text-body-lg tracking-normal text-on-surface-variant">
          {error || 'O case que você procura não está disponível no momento.'}
        </p>
        <Link
          to="/portfolio"
          className="rounded-lg bg-primary px-md py-sm text-label-md font-label-md text-on-primary transition-all hover:shadow-lg"
        >
          Voltar para o Portfólio
        </Link>
      </section>
    )
  }

  return (
    <>
      <section className="relative w-full overflow-hidden bg-surface">
        <div className="mx-auto grid max-w-container-max grid-cols-1 items-center gap-xl px-8 pt-xl pb-md md:grid-cols-2 lg:px-xl">
          <div className="z-10">
            <span className="mb-xs block text-label-sm font-label-sm font-bold tracking-widest text-primary uppercase">
              {project.category}
            </span>
            <h1 className="mb-sm text-display-lg-mobile font-display-lg leading-tight text-on-surface md:text-display-lg">
              {project.name}
            </h1>
            <p className="mb-md max-w-2xl text-body-lg font-body-lg tracking-normal text-on-surface-variant">
              {project.summary}
            </p>
          </div>
          <div className="group relative">
            <div className="absolute -inset-4 rounded-xl bg-primary-container/10 blur-2xl transition-all duration-500 group-hover:bg-primary-container/20" />
            <img
              alt={`Preview do projeto ${project.name}`}
              className="relative aspect-video w-full rounded-xl border border-outline-variant/30 object-cover shadow-xl"
              src={project.heroImage}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-container-max px-8 py-xl lg:px-xl">
        <div className="grid grid-cols-1 gap-xl lg:grid-cols-12">
          <div className="space-y-xl lg:col-span-8">
            <div>
              <h2 className="mb-md text-headline-md font-headline-md text-on-surface">Sobre o Projeto</h2>
              <p className="mb-sm text-body-md font-body-md leading-relaxed text-on-surface-variant">
                {project.description}
              </p>
              <div className="mt-lg grid grid-cols-1 gap-md md:grid-cols-2">
                <div className="rounded-xl border border-outline-variant/20 bg-surface-container-low p-md">
                  <Icon name="bolt" className="mb-xs text-primary" />
                  <h3 className="mb-xs font-bold text-on-surface">O Desafio</h3>
                  <p className="text-body-md font-body-md text-on-surface-variant">{project.challenge}</p>
                </div>
                <div className="rounded-xl border border-outline-variant/20 bg-surface-container-low p-md">
                  <Icon name="auto_awesome" className="mb-xs text-primary" />
                  <h3 className="mb-xs font-bold text-on-surface">A Solução</h3>
                  <p className="text-body-md font-body-md text-on-surface-variant">{project.solution}</p>
                </div>
              </div>
            </div>

            {project.gallery.length > 0 && (
              <div>
                <h2 className="mb-md text-headline-md font-headline-md text-on-surface">Visual do Sistema</h2>
                <div className="grid grid-cols-1 gap-sm md:grid-cols-3">
                  {project.gallery.map((image, index) => (
                    <div
                      key={image.src}
                      className={`group overflow-hidden rounded-xl border border-outline-variant/30 ${
                        index === 0 || index === 3 ? 'md:col-span-2' : ''
                      }`}
                    >
                      <img
                        alt={image.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={image.src}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl bg-inverse-surface p-xl text-surface-bright">
              <h2 className="mb-lg text-headline-md font-headline-md">Resultados Impactantes</h2>
              <div className="grid grid-cols-1 gap-lg text-center sm:grid-cols-3">
                {project.results.map((result) => (
                  <div key={result.label}>
                    <div className="mb-xs text-display-lg font-display-lg text-primary-container">
                      {result.value}
                    </div>
                    <div className="text-label-md font-label-md tracking-wide uppercase opacity-80">
                      {result.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-md">
              <div className="rounded-xl border border-outline-variant/30 bg-white p-md shadow-sm">
                <h3 className="mb-md text-headline-sm font-headline-sm text-on-surface">
                  Detalhes do Projeto
                </h3>
                <div className="space-y-sm">
                  <div>
                    <span className="mb-xs block text-label-sm font-label-sm text-on-surface-variant uppercase">
                      Stack Tecnológica
                    </span>
                    <div className="flex flex-wrap gap-xs">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-secondary-container px-xs py-1 text-label-sm font-label-sm text-on-secondary-container"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-outline-variant/20 pt-sm">
                    <span className="mb-xs block text-label-sm font-label-sm text-on-surface-variant uppercase">
                      Duração
                    </span>
                    <p className="text-body-md font-body-md text-on-surface">{project.duration}</p>
                  </div>
                  <div className="border-t border-outline-variant/20 pt-sm">
                    <span className="mb-xs block text-label-sm font-label-sm text-on-surface-variant uppercase">
                      Papel da Olezele Labs
                    </span>
                    <p className="text-body-md font-body-md text-on-surface">{project.role}</p>
                  </div>
                  <div className="pt-md">
                    <a
                      href="#"
                      className="flex w-full items-center justify-center gap-xs rounded-lg bg-on-surface px-md py-sm text-label-md font-label-md text-surface transition-all hover:bg-on-surface-variant"
                    >
                      Ver Projeto Ao Vivo
                      <Icon name="open_in_new" className="text-[18px]" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl bg-primary-container p-md text-on-primary">
                <div className="absolute -right-4 -bottom-4 opacity-20">
                  <Icon name="rocket_launch" className="text-[120px]" />
                </div>
                <h4 className="relative z-10 mb-xs text-headline-sm font-headline-sm">
                  Gostou do resultado?
                </h4>
                <p className="relative z-10 mb-md text-label-md font-label-md opacity-90">
                  Podemos construir algo tão potente quanto para o seu negócio.
                </p>
                <Link
                  to="/#contato"
                  className="relative z-10 inline-block rounded-lg bg-white px-md py-sm text-label-md font-label-md text-primary transition-all hover:bg-surface-bright"
                >
                  Falar com Especialista
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-surface-container-high py-xl">
        <div className="mx-auto max-w-container-max px-8 text-center lg:px-xl">
          <h2 className="mb-md text-display-lg-mobile font-display-lg text-on-surface md:text-display-lg">
            Pronto para o Próximo Nível?
          </h2>
          <p className="mx-auto mb-lg max-w-2xl text-body-lg font-body-lg tracking-normal text-on-surface-variant">
            Se você busca excelência técnica e design premium para seu próximo produto digital, a
            Olezele Labs é sua parceira estratégica ideal.
          </p>
          <div className="flex flex-col justify-center gap-sm sm:flex-row">
            <Link
              to="/orcamento"
              className="rounded-lg bg-primary-container px-lg py-md text-headline-sm font-headline-sm text-on-primary transition-all hover:bg-primary"
            >
              Iniciar um projeto semelhante
            </Link>
            <Link
              to="/portfolio"
              className="rounded-lg border-2 border-on-surface bg-transparent px-lg py-md text-headline-sm font-headline-sm text-on-surface transition-all hover:bg-on-surface hover:text-white"
            >
              Ver outros cases
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
