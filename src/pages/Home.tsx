import { useState, useEffect, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { api, type Project } from '../services/api'

const services = [
  {
    icon: 'dvr',
    title: 'Sistemas Web',
    description:
      'SaaS robustos e plataformas customizadas focadas em performance e experiência do usuário.',
  },
  {
    icon: 'smartphone',
    title: 'Aplicativos',
    description:
      'Soluções mobile nativas ou híbridas que conectam sua marca ao cotidiano dos seus clientes.',
  },
  {
    icon: 'language',
    title: 'Sites Institucionais',
    description:
      'Design de alta conversão para destacar sua autoridade e atrair novos leads qualificados.',
  },
  {
    icon: 'settings_suggest',
    title: 'Automação',
    description:
      'Elimine tarefas manuais repetitivas integrando fluxos de trabalho inteligentes em sua operação.',
  },
  {
    icon: 'query_stats',
    title: 'Analytics & BI',
    description:
      'Transforme dados em decisões estratégicas com painéis de controle visuais e preditivos.',
  },
  {
    icon: 'extension',
    title: 'Projetos Sob Medida',
    description:
      'Desenvolvimento ágil para desafios específicos que exigem criatividade e precisão técnica.',
  },
]

const differentials = [
  {
    title: 'Desenvolvimento Customizado',
    description: 'Código escrito do zero, sem templates engessados, focado exatamente na sua dor.',
  },
  {
    title: 'Arquitetura Escalável',
    description:
      'Sistemas preparados para suportar o crescimento da sua base de usuários com facilidade.',
  },
  {
    title: 'Segurança em Primeiro Lugar',
    description:
      'Protocolos de criptografia e auditorias de segurança constantes para seus dados.',
  },
]

const stack = [
  { label: 'PHP', color: 'bg-blue-500' },
  { label: 'JavaScript', color: 'bg-yellow-400' },
  { label: 'PostgreSQL', color: 'bg-indigo-500' },
  { label: 'CodeIgniter', color: 'bg-red-500' },
  { label: 'HTML5 / CSS3', color: 'bg-orange-500' },
  { label: 'APIs REST', color: 'bg-green-500' },
  { label: 'Docker', color: 'bg-cyan-600' },
  { label: 'Git', color: 'bg-black' },
]

const methodology = [
  { title: 'Discovery', description: 'Entendimento profundo do negócio e usuário.' },
  { title: 'Design', description: 'Prototipagem rápida e validação de UX/UI.' },
  { title: 'Development', description: 'Sprints ágeis com entrega contínua.' },
]

export function Home() {
  const [contactSent, setContactSent] = useState(false)
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await api.projects.getAll()
        setFeaturedProjects(data.slice(0, 6))
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch projects')
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setContactSent(true)
  }

  if (loading) {
    return (
      <>
        <section id="home" className="relative overflow-hidden px-8 pt-24 pb-xl lg:px-xl">
          <div className="mx-auto flex max-w-container-max flex-col items-center gap-xl lg:flex-row">
            <div className="flex-1 space-y-md text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-4 py-1 text-label-sm font-label-sm text-on-primary-fixed">
                <Icon name="bolt" className="text-sm" />
                Inovação em Desenvolvimento de Software
              </div>
              <h1 className="text-display-lg-mobile font-display-lg leading-tight md:text-display-lg">
                Transformamos ideias em <span className="gradient-text">soluções digitais</span>
              </h1>
              <p className="mx-auto max-w-2xl text-body-lg font-body-lg tracking-normal text-on-surface-variant lg:mx-0">
                Desenvolvemos sistemas, aplicativos, sites e automações que ajudam empresas a crescer,
                automatizar processos e aumentar resultados.
              </p>
              <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row lg:justify-start">
                <Link
                  to="/orcamento"
                  className="rounded-xl bg-primary px-8 py-4 text-label-md font-bold text-on-primary transition-all hover:shadow-xl active:scale-95"
                >
                  Solicitar Orçamento
                </Link>
                <Link
                  to="/portfolio"
                  className="rounded-xl border border-outline-variant bg-secondary-fixed px-8 py-4 text-label-md font-bold text-on-secondary-fixed transition-all hover:bg-secondary-fixed-dim active:scale-95"
                >
                  Ver Portfólio
                </Link>
              </div>
            </div>
            <div className="relative aspect-video w-full flex-1 lg:aspect-square">
              <div className="absolute inset-0 -rotate-2 scale-105 rounded-3xl bg-primary/5" />
              <div className="relative h-full w-full overflow-hidden rounded-3xl border border-outline-variant/30 bg-white shadow-2xl">
                <img
                  className="h-full w-full object-cover"
                  alt="Dashboard SaaS exibido em um laptop moderno"
                  src="/images/home-hero.png"
                />
                <div className="absolute top-4 right-4 left-4 flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="bg-surface-container-low px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-headline-md font-headline-md">Soluções para o Futuro</h2>
              <p className="mx-auto max-w-2xl text-body-md tracking-normal text-on-surface-variant">
                Nossa expertise técnica para impulsionar a transformação digital da sua empresa através
                de tecnologias escaláveis.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="glass-card group rounded-2xl p-md transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                    <Icon name={service.icon} />
                  </div>
                  <h3 className="mb-3 text-headline-sm font-headline-sm">{service.title}</h3>
                  <p className="text-body-md text-on-surface-variant">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden px-8 py-xl lg:px-xl">
          <div className="mx-auto flex max-w-container-max flex-col items-center gap-xl md:flex-row">
            <div className="w-full md:w-1/2">
              <img
                className="aspect-square w-full rounded-3xl object-cover shadow-xl"
                alt="Equipe de desenvolvimento de software colaborando em um espaço moderno"
                src="/images/home-team.png"
              />
            </div>
            <div className="w-full space-y-md md:w-1/2">
              <h2 className="text-headline-md font-headline-md">Por que escolher a Olezele Labs?</h2>
              <ul className="space-y-4">
                {differentials.map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="mt-1 text-primary">
                      <Icon name="check_circle" />
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface">{item.title}</span>
                      <p className="text-body-md text-on-surface-variant">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-surface-container-high px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max text-center">
            <h2 className="mb-xl text-headline-md font-headline-md">Stack Tecnológica</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {stack.map((tech) => (
                <span
                  key={tech.label}
                  className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-6 py-3 text-label-md font-bold transition-colors duration-300 hover:border-primary"
                >
                  <span className={`h-2 w-2 rounded-full ${tech.color}`} />
                  {tech.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max">
            <div className="grid grid-cols-1 gap-xl lg:grid-cols-2">
              <div className="space-y-md">
                <h2 className="text-headline-md font-headline-md">Nascidos para Criar o Futuro</h2>
                <p className="text-body-lg tracking-normal">
                  A <strong>Olezele Labs</strong> surgiu da paixão por transformar problemas complexos em
                  ferramentas simples e elegantes. Somos um laboratório de engenharia focado em resultados
                  tangíveis.
                </p>
                <div className="grid grid-cols-2 gap-sm">
                  <div className="rounded-xl bg-surface-container-low p-sm">
                    <h4 className="mb-1 font-bold text-primary">Missão</h4>
                    <p className="text-body-md text-on-surface-variant">
                      Capacitar empresas através de software que gera valor real.
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface-container-low p-sm">
                    <h4 className="mb-1 font-bold text-primary">Visão</h4>
                    <p className="text-body-md text-on-surface-variant">
                      Ser referência em inovação técnica no mercado de SaaS.
                    </p>
                  </div>
                </div>
                <div className="pt-4">
                  <h4 className="mb-4 font-bold">Nossa Metodologia</h4>
                  <div className="flex flex-col gap-4">
                    {methodology.map((step, index) => (
                      <div key={step.title} className="flex gap-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-on-primary">
                          {index + 1}
                        </div>
                        <p className="text-body-md">
                          <strong>{step.title}:</strong> {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
                <img
                  className="relative z-10 h-full w-full rounded-3xl object-cover shadow-2xl grayscale transition-all duration-700 hover:grayscale-0"
                  alt="Sessão colaborativa de desenvolvimento em ambiente de laboratório"
                  src="/images/home-about.png"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="bg-surface-container-low px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max">
            <div className="mb-xl text-center">
              <h2 className="mb-4 text-headline-md font-headline-md">Portfólio em Destaque</h2>
              <p className="text-body-md text-on-surface-variant">
                Alguns dos projetos que entregamos recentemente com excelência técnica.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <Link
                  key={project.slug}
                  to={`/portfolio/${project.slug}`}
                  className="group overflow-hidden rounded-2xl border border-outline-variant/30 bg-white transition-all duration-500 hover:shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      alt={`Interface do projeto ${project.name}`}
                      src={project.featureImage}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="rounded-lg bg-white px-4 py-2 font-bold text-primary">Ver Case</span>
                    </div>
                  </div>
                  <div className="p-md">
                    <span className="text-label-sm font-bold tracking-widest text-primary uppercase">
                      {project.category}
                    </span>
                    <h3 className="mt-2 text-headline-sm font-bold">{project.name}</h3>
                    <div className="mt-4 flex gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-surface-container px-2 py-1 text-[10px] font-bold uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max overflow-hidden rounded-[40px] bg-inverse-surface p-xl text-center">
            <div className="relative z-10 space-y-md">
              <h2 className="text-display-lg-mobile font-display-lg text-surface-bright md:text-display-lg">
                Pronto para transformar sua ideia em realidade?
              </h2>
              <p className="mx-auto max-w-2xl text-body-lg tracking-normal text-surface-variant">
                Vamos conversar sobre seu projeto e descobrir como a tecnologia pode acelerar seu
                crescimento.
              </p>
              <Link
                to="/orcamento"
                className="inline-block rounded-2xl bg-primary px-12 py-5 text-headline-sm font-bold text-on-primary shadow-2xl shadow-primary/40 transition-all hover:scale-105"
              >
                Solicitar Projeto
              </Link>
            </div>
          </div>
        </section>

        <section id="contato" className="px-8 py-xl lg:px-xl">
          <div className="mx-auto grid max-w-container-max grid-cols-1 gap-xl lg:grid-cols-2">
            <div className="space-y-md">
              <h2 className="text-headline-md font-headline-md">Fale Conosco</h2>
              <p className="text-body-lg tracking-normal text-on-surface-variant">
                Estamos ansiosos para ouvir sobre seu próximo grande desafio técnico.
              </p>
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon name="call" />
                  </div>
                  <div>
                    <p className="text-label-sm font-bold tracking-wide text-on-surface-variant uppercase">
                      WhatsApp
                    </p>
                    <p className="text-body-md font-bold text-on-surface">+55 (11) 97276-4746</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon name="mail" />
                  </div>
                  <div>
                    <p className="text-label-sm font-bold tracking-wide text-on-surface-variant uppercase">
                      E-mail
                    </p>
                    <p className="text-body-md font-bold text-on-surface">contato@olezelelabs.com.br</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-3xl p-md shadow-xl">
              <form className="space-y-4" onSubmit={handleContactSubmit}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface" htmlFor="contact-name">
                      Nome
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Seu nome"
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface" htmlFor="contact-email">
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="seu@email.com"
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-label-md font-bold text-on-surface" htmlFor="contact-phone">
                    Telefone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="(00) 00000-0000"
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-label-md font-bold text-on-surface" htmlFor="contact-message">
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Conte-nos sobre seu projeto..."
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary py-4 text-label-md font-bold text-on-primary transition-all hover:shadow-lg active:scale-95"
                >
                  Enviar Mensagem
                </button>
                {contactSent && (
                  <p className="text-center text-label-md text-primary" role="status">
                    Mensagem enviada! Entraremos em contato em breve.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </>
    )
  }

  if (error) {
    return (
      <>
        <section id="home" className="relative overflow-hidden px-8 pt-24 pb-xl lg:px-xl">
          <div className="mx-auto flex max-w-container-max flex-col items-center gap-xl lg:flex-row">
            <div className="flex-1 space-y-md text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-4 py-1 text-label-sm font-label-sm text-on-primary-fixed">
                <Icon name="bolt" className="text-sm" />
                Inovação em Engenharia de Software
              </div>
              <h1 className="text-display-lg-mobile font-display-lg leading-tight md:text-display-lg">
                Transformamos ideias em <span className="gradient-text">soluções digitais</span>
              </h1>
              <p className="mx-auto max-w-2xl text-body-lg font-body-lg tracking-normal text-on-surface-variant lg:mx-0">
                Desenvolvemos sistemas, aplicativos, sites e automações que ajudam empresas a crescer,
                automatizar processos e aumentar resultados.
              </p>
              <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row lg:justify-start">
                <Link
                  to="/orcamento"
                  className="rounded-xl bg-primary px-8 py-4 text-label-md font-bold text-on-primary transition-all hover:shadow-xl active:scale-95"
                >
                  Solicitar Orçamento
                </Link>
                <Link
                  to="/portfolio"
                  className="rounded-xl border border-outline-variant bg-secondary-fixed px-8 py-4 text-label-md font-bold text-on-secondary-fixed transition-all hover:bg-secondary-fixed-dim active:scale-95"
                >
                  Ver Portfólio
                </Link>
              </div>
            </div>
            <div className="relative aspect-video w-full flex-1 lg:aspect-square">
              <div className="absolute inset-0 -rotate-2 scale-105 rounded-3xl bg-primary/5" />
              <div className="relative h-full w-full overflow-hidden rounded-3xl border border-outline-variant/30 bg-white shadow-2xl">
                <img
                  className="h-full w-full object-cover"
                  alt="Dashboard SaaS exibido em um laptop moderno"
                  src="/images/home-hero.png"
                />
                <div className="absolute top-4 right-4 left-4 flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="bg-surface-container-low px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-headline-md font-headline-md">Soluções para o Futuro</h2>
              <p className="mx-auto max-w-2xl text-body-md tracking-normal text-on-surface-variant">
                Nossa expertise técnica para impulsionar a transformação digital da sua empresa através
                de tecnologias escaláveis.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="glass-card group rounded-2xl p-md transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                    <Icon name={service.icon} />
                  </div>
                  <h3 className="mb-3 text-headline-sm font-headline-sm">{service.title}</h3>
                  <p className="text-body-md text-on-surface-variant">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden px-8 py-xl lg:px-xl">
          <div className="mx-auto flex max-w-container-max flex-col items-center gap-xl md:flex-row">
            <div className="w-full md:w-1/2">
              <img
                className="aspect-square w-full rounded-3xl object-cover shadow-xl"
                alt="Equipe de engenharia de software colaborando em um espaço moderno"
                src="/images/home-team.png"
              />
            </div>
            <div className="w-full space-y-md md:w-1/2">
              <h2 className="text-headline-md font-headline-md">Por que escolher a Olezele Labs?</h2>
              <ul className="space-y-4">
                {differentials.map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="mt-1 text-primary">
                      <Icon name="check_circle" />
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface">{item.title}</span>
                      <p className="text-body-md text-on-surface-variant">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-surface-container-high px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max text-center">
            <h2 className="mb-xl text-headline-md font-headline-md">Stack Tecnológica</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {stack.map((tech) => (
                <span
                  key={tech.label}
                  className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-6 py-3 text-label-md font-bold transition-colors duration-300 hover:border-primary"
                >
                  <span className={`h-2 w-2 rounded-full ${tech.color}`} />
                  {tech.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max">
            <div className="grid grid-cols-1 gap-xl lg:grid-cols-2">
              <div className="space-y-md">
                <h2 className="text-headline-md font-headline-md">Nascidos para Criar o Futuro</h2>
                <p className="text-body-lg tracking-normal">
                  A <strong>Olezele Labs</strong> surgiu da paixão por transformar problemas complexos em
                  ferramentas simples e elegantes. Somos um laboratório de engenharia focado em resultados
                  tangíveis.
                </p>
                <div className="grid grid-cols-2 gap-sm">
                  <div className="rounded-xl bg-surface-container-low p-sm">
                    <h4 className="mb-1 font-bold text-primary">Missão</h4>
                    <p className="text-body-md text-on-surface-variant">
                      Capacitar empresas através de software que gera valor real.
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface-container-low p-sm">
                    <h4 className="mb-1 font-bold text-primary">Visão</h4>
                    <p className="text-body-md text-on-surface-variant">
                      Ser referência em inovação técnica no mercado de SaaS.
                    </p>
                  </div>
                </div>
                <div className="pt-4">
                  <h4 className="mb-4 font-bold">Nossa Metodologia</h4>
                  <div className="flex flex-col gap-4">
                    {methodology.map((step, index) => (
                      <div key={step.title} className="flex gap-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-on-primary">
                          {index + 1}
                        </div>
                        <p className="text-body-md">
                          <strong>{step.title}:</strong> {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
                <img
                  className="relative z-10 h-full w-full rounded-3xl object-cover shadow-2xl grayscale transition-all duration-700 hover:grayscale-0"
                  alt="Sessão colaborativa de desenvolvimento em ambiente de laboratório"
                  src="/images/home-about.png"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="bg-surface-container-low px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max">
            <div className="mb-xl text-center">
              <h2 className="mb-4 text-headline-md font-headline-md">Portfólio em Destaque</h2>
              <p className="text-body-md text-on-surface-variant">
                Erro ao carregar projetos em destaque.
              </p>
            </div>
          </div>
        </section>

        <section className="relative px-8 py-xl lg:px-xl">
          <div className="mx-auto max-w-container-max overflow-hidden rounded-[40px] bg-inverse-surface p-xl text-center">
            <div className="relative z-10 space-y-md">
              <h2 className="text-display-lg-mobile font-display-lg text-surface-bright md:text-display-lg">
                Pronto para transformar sua ideia em realidade?
              </h2>
              <p className="mx-auto max-w-2xl text-body-lg tracking-normal text-surface-variant">
                Vamos conversar sobre seu projeto e descobrir como a tecnologia pode acelerar seu
                crescimento.
              </p>
              <Link
                to="/orcamento"
                className="inline-block rounded-2xl bg-primary px-12 py-5 text-headline-sm font-bold text-on-primary shadow-2xl shadow-primary/40 transition-all hover:scale-105"
              >
                Solicitar Projeto
              </Link>
            </div>
          </div>
        </section>

        <section id="contato" className="px-8 py-xl lg:px-xl">
          <div className="mx-auto grid max-w-container-max grid-cols-1 gap-xl lg:grid-cols-2">
            <div className="space-y-md">
              <h2 className="text-headline-md font-headline-md">Fale Conosco</h2>
              <p className="text-body-lg tracking-normal text-on-surface-variant">
                Estamos ansiosos para ouvir sobre seu próximo grande desafio técnico.
              </p>
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon name="call" />
                  </div>
                  <div>
                    <p className="text-label-sm font-bold tracking-wide text-on-surface-variant uppercase">
                      WhatsApp
                    </p>
                    <p className="text-body-md font-bold text-on-surface">+55 (11) 97276-4746</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon name="mail" />
                  </div>
                  <div>
                    <p className="text-label-sm font-bold tracking-wide text-on-surface-variant uppercase">
                      E-mail
                    </p>
                    <p className="text-body-md font-bold text-on-surface">contato@olezelelabs.com.br</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-3xl p-md shadow-xl">
              <form className="space-y-4" onSubmit={handleContactSubmit}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface" htmlFor="contact-name">
                      Nome
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Seu nome"
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md font-bold text-on-surface" htmlFor="contact-email">
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="seu@email.com"
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-label-md font-bold text-on-surface" htmlFor="contact-phone">
                    Telefone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="(00) 00000-0000"
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-label-md font-bold text-on-surface" htmlFor="contact-message">
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Conte-nos sobre seu projeto..."
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary py-4 text-label-md font-bold text-on-primary transition-all hover:shadow-lg active:scale-95"
                >
                  Enviar Mensagem
                </button>
                {contactSent && (
                  <p className="text-center text-label-md text-primary" role="status">
                    Mensagem enviada! Entraremos em contato em breve.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section id="home" className="relative overflow-hidden px-8 pt-24 pb-xl lg:px-xl">
        <div className="mx-auto flex max-w-container-max flex-col items-center gap-xl lg:flex-row">
          <div className="flex-1 space-y-md text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-4 py-1 text-label-sm font-label-sm text-on-primary-fixed">
              <Icon name="bolt" className="text-sm" />
              Inovação em Engenharia de Software
            </div>
            <h1 className="text-display-lg-mobile font-display-lg leading-tight md:text-display-lg">
              Transformamos ideias em <span className="gradient-text">soluções digitais</span>
            </h1>
            <p className="mx-auto max-w-2xl text-body-lg font-body-lg tracking-normal text-on-surface-variant lg:mx-0">
              Desenvolvemos sistemas, aplicativos, sites e automações que ajudam empresas a crescer,
              automatizar processos e aumentar resultados.
            </p>
            <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row lg:justify-start">
              <Link
                to="/orcamento"
                className="rounded-xl bg-primary px-8 py-4 text-label-md font-bold text-on-primary transition-all hover:shadow-xl active:scale-95"
              >
                Solicitar Orçamento
              </Link>
              <Link
                to="/portfolio"
                className="rounded-xl border border-outline-variant bg-secondary-fixed px-8 py-4 text-label-md font-bold text-on-secondary-fixed transition-all hover:bg-secondary-fixed-dim active:scale-95"
              >
                Ver Portfólio
              </Link>
            </div>
          </div>
          <div className="relative aspect-video w-full flex-1 lg:aspect-square">
            <div className="absolute inset-0 -rotate-2 scale-105 rounded-3xl bg-primary/5" />
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-outline-variant/30 bg-white shadow-2xl">
              <img
                className="h-full w-full object-cover"
                alt="Dashboard SaaS exibido em um laptop moderno"
                src="/images/home-hero.png"
              />
              <div className="absolute top-4 right-4 left-4 flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="bg-surface-container-low px-8 py-xl lg:px-xl">
        <div className="mx-auto max-w-container-max">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-headline-md font-headline-md">Soluções para o Futuro</h2>
            <p className="mx-auto max-w-2xl text-body-md tracking-normal text-on-surface-variant">
              Nossa expertise técnica para impulsionar a transformação digital da sua empresa através
              de tecnologias escaláveis.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="glass-card group rounded-2xl p-md transition-all duration-300 hover:-translate-y-2"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                  <Icon name={service.icon} />
                </div>
                <h3 className="mb-3 text-headline-sm font-headline-sm">{service.title}</h3>
                <p className="text-body-md text-on-surface-variant">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden px-8 py-xl lg:px-xl">
        <div className="mx-auto flex max-w-container-max flex-col items-center gap-xl md:flex-row">
          <div className="w-full md:w-1/2">
            <img
              className="aspect-square w-full rounded-3xl object-cover shadow-xl"
              alt="Equipe de engenharia de software colaborando em um espaço moderno"
              src="/images/home-team.png"
            />
          </div>
          <div className="w-full space-y-md md:w-1/2">
            <h2 className="text-headline-md font-headline-md">Por que escolher a Olezele Labs?</h2>
            <ul className="space-y-4">
              {differentials.map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <div className="mt-1 text-primary">
                    <Icon name="check_circle" />
                  </div>
                  <div>
                    <span className="block font-bold text-on-surface">{item.title}</span>
                    <p className="text-body-md text-on-surface-variant">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="skills" className="bg-surface-container-high px-8 py-xl lg:px-xl">
        <div className="mx-auto max-w-container-max text-center">
          <h2 className="mb-xl text-headline-md font-headline-md">Stack Tecnológica</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {stack.map((tech) => (
              <span
                key={tech.label}
                className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-6 py-3 text-label-md font-bold transition-colors duration-300 hover:border-primary"
              >
                <span className={`h-2 w-2 rounded-full ${tech.color}`} />
                {tech.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="px-8 py-xl lg:px-xl">
        <div className="mx-auto max-w-container-max">
          <div className="grid grid-cols-1 gap-xl lg:grid-cols-2">
            <div className="space-y-md">
              <h2 className="text-headline-md font-headline-md">Nascidos para Criar o Futuro</h2>
              <p className="text-body-lg tracking-normal">
                A <strong>Olezele Labs</strong> surgiu da paixão por transformar problemas complexos em
                ferramentas simples e elegantes. Somos um laboratório de engenharia focado em resultados
                tangíveis.
              </p>
              <div className="grid grid-cols-2 gap-sm">
                <div className="rounded-xl bg-surface-container-low p-sm">
                  <h4 className="mb-1 font-bold text-primary">Missão</h4>
                  <p className="text-body-md text-on-surface-variant">
                    Capacitar empresas através de software que gera valor real.
                  </p>
                </div>
                <div className="rounded-xl bg-surface-container-low p-sm">
                  <h4 className="mb-1 font-bold text-primary">Visão</h4>
                  <p className="text-body-md text-on-surface-variant">
                    Ser referência em inovação técnica no mercado de SaaS.
                  </p>
                </div>
              </div>
              <div className="pt-4">
                <h4 className="mb-4 font-bold">Nossa Metodologia</h4>
                <div className="flex flex-col gap-4">
                  {methodology.map((step, index) => (
                    <div key={step.title} className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-on-primary">
                        {index + 1}
                      </div>
                      <p className="text-body-md">
                        <strong>{step.title}:</strong> {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
              <img
                className="relative z-10 h-full w-full rounded-3xl object-cover shadow-2xl grayscale transition-all duration-700 hover:grayscale-0"
                alt="Sessão colaborativa de desenvolvimento em ambiente de laboratório"
                src="/images/home-about.png"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="bg-surface-container-low px-8 py-xl lg:px-xl">
        <div className="mx-auto max-w-container-max">
          <div className="mb-xl text-center">
            <h2 className="mb-4 text-headline-md font-headline-md">Portfólio em Destaque</h2>
            <p className="text-body-md text-on-surface-variant">
              Alguns dos projetos que entregamos recentemente com excelência técnica.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/portfolio/${project.slug}`}
                className="group overflow-hidden rounded-2xl border border-outline-variant/30 bg-white transition-all duration-500 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt={`Interface do projeto ${project.name}`}
                    src={project.featureImage}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/20 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="rounded-lg bg-white px-4 py-2 font-bold text-primary">Ver Case</span>
                  </div>
                </div>
                <div className="p-md">
                  <span className="text-label-sm font-bold tracking-widest text-primary uppercase">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-headline-sm font-bold">{project.name}</h3>
                  <div className="mt-4 flex gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-surface-container px-2 py-1 text-[10px] font-bold uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-8 py-xl lg:px-xl">
        <div className="mx-auto max-w-container-max overflow-hidden rounded-[40px] bg-inverse-surface p-xl text-center">
          <div className="relative z-10 space-y-md">
            <h2 className="text-display-lg-mobile font-display-lg text-surface-bright md:text-display-lg">
              Pronto para transformar sua ideia em realidade?
            </h2>
            <p className="mx-auto max-w-2xl text-body-lg tracking-normal text-surface-variant">
              Vamos conversar sobre seu projeto e descobrir como a tecnologia pode acelerar seu
              crescimento.
            </p>
            <Link
              to="/orcamento"
              className="inline-block rounded-2xl bg-primary px-12 py-5 text-headline-sm font-bold text-on-primary shadow-2xl shadow-primary/40 transition-all hover:scale-105"
            >
              Solicitar Projeto
            </Link>
          </div>
        </div>
      </section>

      <section id="contato" className="px-8 py-xl lg:px-xl">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-xl lg:grid-cols-2">
          <div className="space-y-md">
            <h2 className="text-headline-md font-headline-md">Fale Conosco</h2>
            <p className="text-body-lg tracking-normal text-on-surface-variant">
              Estamos ansiosos para ouvir sobre seu próximo grande desafio técnico.
            </p>
            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name="call" />
                </div>
                <div>
                  <p className="text-label-sm font-bold tracking-wide text-on-surface-variant uppercase">
                    WhatsApp
                  </p>
                  <p className="text-body-md font-bold text-on-surface">+55 (11) 97276-4746</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name="mail" />
                </div>
                <div>
                  <p className="text-label-sm font-bold tracking-wide text-on-surface-variant uppercase">
                    E-mail
                  </p>
                  <p className="text-body-md font-bold text-on-surface">contato@olezelelabs.com.br</p>
                </div>
              </div>
            </div>
          </div>
          <div className="glass-card rounded-3xl p-md shadow-xl">
            <form className="space-y-4" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-label-md font-bold text-on-surface" htmlFor="contact-name">
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Seu nome"
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-label-md font-bold text-on-surface" htmlFor="contact-email">
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="seu@email.com"
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-label-md font-bold text-on-surface" htmlFor="contact-phone">
                  Telefone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="(00) 00000-0000"
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <label className="text-label-md font-bold text-on-surface" htmlFor="contact-message">
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Conte-nos sobre seu projeto..."
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-primary py-4 text-label-md font-bold text-on-primary transition-all hover:shadow-lg active:scale-95"
              >
                Enviar Mensagem
              </button>
              {contactSent && (
                <p className="text-center text-label-md text-primary" role="status">
                  Mensagem enviada! Entraremos em contato em breve.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
