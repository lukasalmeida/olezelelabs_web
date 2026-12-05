export type ProjectResult = {
  value: string
  label: string
}

export type ProjectImage = {
  src: string
  alt: string
}

export type Project = {
  slug: string
  name: string
  category: string
  tags: string[]
  cardImage: string
  featureImage: string
  heroImage: string
  summary: string
  description: string
  challenge: string
  solution: string
  results: ProjectResult[]
  stack: string[]
  duration: string
  role: string
  gallery: ProjectImage[]
}

export const projects: Project[] = [
  {
    slug: 'nextlevel-commerce',
    name: 'NextLevel Commerce',
    category: 'E-commerce',
    tags: ['PHP', 'React'],
    cardImage: '/images/projects/nextlevel-commerce.png',
    featureImage: '/images/home/portfolio-nextlevel.png',
    heroImage: '/images/projects/nextlevel-hero.png',
    summary:
      'Uma plataforma SaaS escalável projetada para redefinir a experiência de compra online com latência zero e design centrado no usuário.',
    description:
      'O NextLevel Commerce foi desenvolvido para atender uma demanda crescente por marketplaces que suportam volumes massivos de transações simultâneas sem comprometer a performance. Nossa missão foi criar uma arquitetura resiliente que permitisse personalização total da jornada de compra.',
    challenge:
      'Superar gargalos de banco de dados durante picos de tráfego (como Black Friday) e reduzir o tempo de carregamento inicial para menos de 1 segundo.',
    solution:
      'Implementação de uma arquitetura de microsserviços com cache distribuído em camadas e um frontend otimizado com SSR e hidratação seletiva.',
    results: [
      { value: '+300%', label: 'Conversão de Vendas' },
      { value: '-65%', label: 'Custo de Infra' },
      { value: '0.8s', label: 'Carregamento Médio' },
    ],
    stack: ['React (Next.js)', 'Node.js', 'PostgreSQL', 'Redis', 'AWS SQS', 'Tailwind CSS'],
    duration: '6 Meses de Desenvolvimento',
    role: 'Arquitetura de Software, UI/UX Design, Desenvolvimento Full-stack, DevOps.',
    gallery: [
      { src: '/images/projects/nextlevel-analytics.png', alt: 'Painel de analytics do NextLevel Commerce' },
      { src: '/images/projects/nextlevel-mobile.png', alt: 'Checkout mobile do NextLevel Commerce' },
      { src: '/images/projects/nextlevel-code.png', alt: 'Código do frontend do NextLevel Commerce' },
      { src: '/images/projects/nextlevel-desktop.png', alt: 'Catálogo desktop do NextLevel Commerce' },
    ],
  },
  {
    slug: 'swiftwallet-pro',
    name: 'SwiftWallet Pro',
    category: 'Fintech',
    tags: ['Flutter', 'Node.js'],
    cardImage: '/images/projects/swiftwallet-pro.png',
    featureImage: '/images/home/portfolio-swiftwallet.png',
    heroImage: '/images/projects/swiftwallet-pro.png',
    summary:
      'Uma carteira digital completa para gerenciar saldos, transações e pagamentos com segurança de nível bancário.',
    description:
      'O SwiftWallet Pro nasceu para simplificar a relação das pessoas com o dinheiro. Reunimos contas, cartões e transferências em um aplicativo fluido, com autenticação forte e visibilidade total das transações em tempo real.',
    challenge:
      'Entregar uma experiência financeira premium em Android e iOS sem abrir mão de segurança, disponibilidade e desempenho em conexões instáveis.',
    solution:
      'Aplicativo Flutter com armazenamento local criptografado, API Node.js orientada a eventos e camadas de observabilidade para monitorar cada operação crítica.',
    results: [
      { value: '+120k', label: 'Usuários Ativos' },
      { value: '99.9%', label: 'Disponibilidade' },
      { value: '4.8★', label: 'Avaliação nas Lojas' },
    ],
    stack: ['Flutter', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    duration: '5 Meses de Desenvolvimento',
    role: 'Arquitetura Mobile, UI/UX Design, Desenvolvimento Full-stack, Segurança.',
    gallery: [],
  },
  {
    slug: 'logitrack-360',
    name: 'LogiTrack 360',
    category: 'Logistics',
    tags: ['Python', 'React'],
    cardImage: '/images/projects/logitrack-360.png',
    featureImage: '/images/home/portfolio-logitrack.png',
    heroImage: '/images/projects/logitrack-360.png',
    summary:
      'Torre de controle logística com rastreamento em tempo real, rotas otimizadas e indicadores operacionais.',
    description:
      'O LogiTrack 360 centraliza a operação logística de ponta a ponta. Motoristas, centros de distribuição e gestores acompanham cada entrega em um mapa interativo com alertas e previsões de atraso.',
    challenge:
      'Integrar dados de múltiplas transportadoras e sensores IoT em uma visão única, mantendo o mapa responsivo sob milhares de eventos por minuto.',
    solution:
      'Pipeline de dados em Python com processamento assíncrono, cache geoespacial e um frontend React alimentado por WebSockets.',
    results: [
      { value: '-35%', label: 'Atrasos em Entregas' },
      { value: '+18%', label: 'Eficiência de Frota' },
      { value: '2min', label: 'Latência de Eventos' },
    ],
    stack: ['Python', 'React', 'PostGIS', 'Kafka', 'Redis'],
    duration: '4 Meses de Desenvolvimento',
    role: 'Arquitetura de Dados, Desenvolvimento Full-stack, Integração IoT.',
    gallery: [],
  },
  {
    slug: 'medicare-system',
    name: 'MediCare System',
    category: 'Healthcare',
    tags: ['Go', 'Next.js'],
    cardImage: '/images/projects/medicare-system.png',
    featureImage: '/images/home/portfolio-medicare.png',
    heroImage: '/images/projects/medicare-system.png',
    summary:
      'Plataforma de gestão clínica para prontuários, agendamentos e acompanhamento de pacientes.',
    description:
      'O MediCare System conecta equipes médicas e pacientes em um ambiente seguro. Prontuários eletrônicos, agenda inteligente e telemetria de saúde ficam disponíveis em uma interface clara e confiável.',
    challenge:
      'Garantir conformidade com a LGPD e alta disponibilidade para dados sensíveis, sem tornar a rotina dos profissionais mais lenta.',
    solution:
      'Backend em Go com trilhas de auditoria imutáveis, criptografia em repouso e um frontend Next.js com renderização no servidor.',
    results: [
      { value: '-40%', label: 'Tempo de Atendimento' },
      { value: '+95%', label: 'Satisfação dos Pacientes' },
      { value: '100%', label: 'Conformidade LGPD' },
    ],
    stack: ['Go', 'Next.js', 'PostgreSQL', 'Docker', 'AWS'],
    duration: '7 Meses de Desenvolvimento',
    role: 'Arquitetura de Software, UI/UX Design, Desenvolvimento Full-stack, Compliance.',
    gallery: [],
  },
  {
    slug: 'relationpro-crm',
    name: 'RelationPro CRM',
    category: 'SaaS',
    tags: ['Vue.js', 'Laravel'],
    cardImage: '/images/projects/relationpro-crm.png',
    featureImage: '/images/home/portfolio-relationpro.png',
    heroImage: '/images/projects/relationpro-crm.png',
    summary:
      'CRM completo para equipes comerciais com funis de vendas, automações e relatórios em tempo real.',
    description:
      'O RelationPro CRM organiza a jornada do lead até o fechamento. Funis visuais, automações de follow-up e dashboards de produtividade dão clareza para o time comercial tomar decisões melhores.',
    challenge:
      'Substituir planilhas dispersas por uma fonte única de verdade sem interromper a operação comercial em andamento.',
    solution:
      'Backend Laravel com filas para automações, frontend Vue.js componentizado e importação assistida dos dados legados.',
    results: [
      { value: '+45%', label: 'Taxa de Conversão' },
      { value: '-30%', label: 'Ciclo de Vendas' },
      { value: '+200', label: 'Equipes Atendidas' },
    ],
    stack: ['Vue.js', 'Laravel', 'MySQL', 'Redis', 'Docker'],
    duration: '5 Meses de Desenvolvimento',
    role: 'Arquitetura de Software, UI/UX Design, Desenvolvimento Full-stack.',
    gallery: [],
  },
  {
    slug: 'luxestate-portal',
    name: 'LuxEstate Portal',
    category: 'Real Estate',
    tags: ['PHP', 'Tailwind'],
    cardImage: '/images/projects/luxestate-portal.png',
    featureImage: '/images/home/portfolio-luxestate.png',
    heroImage: '/images/projects/luxestate-portal.png',
    summary:
      'Portal imobiliário de alto padrão com busca avançada, tour virtual e apresentação premium dos imóveis.',
    description:
      'O LuxEstate Portal valoriza cada imóvel com uma experiência visual sofisticada. Busca facetada, mapas interativos e páginas de detalhe ricas conectam compradores exigentes às melhores oportunidades.',
    challenge:
      'Equilibrar imagens em alta resolução com carregamento rápido e SEO impecável para cada listagem.',
    solution:
      'Entrega otimizada de imagens, renderização server-side em PHP e um design system em Tailwind CSS focado em performance.',
    results: [
      { value: '+80%', label: 'Leads Qualificados' },
      { value: '1.1s', label: 'Carregamento Médio' },
      { value: '+3x', label: 'Tempo em Página' },
    ],
    stack: ['PHP', 'Tailwind CSS', 'MySQL', 'Cloudflare', 'SEO'],
    duration: '3 Meses de Desenvolvimento',
    role: 'Arquitetura Web, UI/UX Design, Desenvolvimento Full-stack, SEO.',
    gallery: [],
  },
  {
    slug: 'edustream-platform',
    name: 'EduStream Platform',
    category: 'Education',
    tags: ['Node.js', 'React'],
    cardImage: '/images/projects/edustream-platform.png',
    featureImage: '/images/projects/edustream-platform.png',
    heroImage: '/images/projects/edustream-platform.png',
    summary:
      'Ambiente de ensino online com videoaulas, trilhas de aprendizado e acompanhamento de progresso.',
    description:
      'A EduStream Platform torna o aprendizado remoto envolvente. Trilhas personalizadas, quizzes interativos e relatórios de progresso mantêm alunos e professores alinhados.',
    challenge:
      'Transmitir vídeo com qualidade adaptativa para milhares de alunos simultâneos sem perder a fluidez da plataforma.',
    solution:
      'Streaming adaptativo com CDN, backend Node.js escalável e um frontend React com carregamento incremental.',
    results: [
      { value: '+50k', label: 'Alunos Ativos' },
      { value: '+60%', label: 'Conclusão de Cursos' },
      { value: '99.95%', label: 'Disponibilidade' },
    ],
    stack: ['Node.js', 'React', 'PostgreSQL', 'AWS MediaConvert', 'CDN'],
    duration: '6 Meses de Desenvolvimento',
    role: 'Arquitetura de Software, UI/UX Design, Desenvolvimento Full-stack.',
    gallery: [],
  },
  {
    slug: 'agrotech-monitor',
    name: 'AgroTech Monitor',
    category: 'Agribusiness',
    tags: ['Python', 'IoT'],
    cardImage: '/images/projects/agrotech-monitor.png',
    featureImage: '/images/projects/agrotech-monitor.png',
    heroImage: '/images/projects/agrotech-monitor.png',
    summary:
      'Monitoramento agrícola com sensores IoT, mapas de produtividade e alertas de irrigação.',
    description:
      'O AgroTech Monitor leva inteligência de dados ao campo. Sensores de solo e clima alimentam painéis que orientam a irrigação e reduzem desperdícios em larga escala.',
    challenge:
      'Processar telemetria de milhares de sensores em áreas rurais com conectividade limitada.',
    solution:
      'Edge computing nos dispositivos, sincronização resiliente e um pipeline Python para análises preditivas.',
    results: [
      { value: '-30%', label: 'Consumo de Água' },
      { value: '+22%', label: 'Produtividade' },
      { value: '15min', label: 'Intervalo de Leitura' },
    ],
    stack: ['Python', 'IoT', 'TimescaleDB', 'Grafana', 'MQTT'],
    duration: '4 Meses de Desenvolvimento',
    role: 'Arquitetura de Dados, Integração IoT, Desenvolvimento Full-stack.',
    gallery: [],
  },
  {
    slug: 'securegate-auth',
    name: 'SecureGate Auth',
    category: 'Cybersecurity',
    tags: ['Rust', 'WebAssembly'],
    cardImage: '/images/projects/securegate-auth.png',
    featureImage: '/images/projects/securegate-auth.png',
    heroImage: '/images/projects/securegate-auth.png',
    summary:
      'Central de identidade e autenticação com criptografia moderna e monitoramento de acessos.',
    description:
      'O SecureGate Auth centraliza autenticação, permissões e auditoria de acessos. Uma base em Rust e WebAssembly entrega validações críticas com desempenho e segurança máximos.',
    challenge:
      'Reduzir o atrito no login sem abrir mão de proteção contra fraude, vazamento de credenciais e ataques automatizados.',
    solution:
      'Autenticação multifator adaptativa, tokens de curta duração e criptografia executada no cliente via WebAssembly.',
    results: [
      { value: '-90%', label: 'Tentativas de Fraude' },
      { value: '<50ms', label: 'Latência de Validação' },
      { value: '100%', label: 'Auditoria de Acessos' },
    ],
    stack: ['Rust', 'WebAssembly', 'Node.js', 'Redis', 'OAuth 2.1'],
    duration: '3 Meses de Desenvolvimento',
    role: 'Arquitetura de Segurança, Desenvolvimento Full-stack, Pen Testing.',
    gallery: [],
  },
]

export function getProjectBySlug(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}
