import { useState, type FormEvent } from 'react'
import { Icon } from '../components/Icon'
import { api, type QuoteData } from '../services/api'

const projectTypes = [
  { value: 'sistema-web', label: 'Desenvolvimento de Sistema Web', icon: 'web' },
  { value: 'app-mobile', label: 'Aplicativo Mobile', icon: 'smartphone' },
  { value: 'site-institucional', label: 'Site Institucional', icon: 'language' },
  { value: 'landing-page', label: 'Landing Page', icon: 'rocket' },
  { value: 'ecommerce', label: 'E-commerce', icon: 'shopping_cart' },
  { value: 'automacao', label: 'Automação de Processos', icon: 'settings_suggest' },
  { value: 'integracao', label: 'Integração entre Sistemas', icon: 'hub' },
  { value: 'dashboard', label: 'Dashboard / Analytics', icon: 'analytics' },
  { value: 'manutencao', label: 'Manutenção de Sistema Existente', icon: 'build' },
  { value: 'outro', label: 'Outro', icon: 'more_horiz' },
]

const features = [
  'Login de usuários / Permissões',
  'Dashboard e relatórios',
  'Integração com WhatsApp / API',
  'Pagamentos Online',
  'Área do Cliente',
  'Upload de arquivos',
  'Assinatura Eletrônica',
  'App Android & iOS',
  'Painel administrativo',
  'Integração com ERP',
  'Integração com API',
  'Notificações',
]

const statuses = [
  'Não, é um projeto novo',
  'Tenho apenas a ideia',
  'Tenho documentação / Layout Pronto',
  'Tenho um sistema que precisa ser melhorado',
]

const budgetOptions = [
  'Até R$ 2.000',
  'R$ 2.000 a R$ 5.000',
  'R$ 5.000 a R$ 10.000',
  'R$ 10.000 a R$ 20.000',
  'Acima de R$ 20.000',
  'Prefiro conversar primeiro',
]

const startOptions = ['Imediatamente', 'Nos próximos 30 dias', 'Em até 3 meses', 'Sem prazo definido']

const deadlineOptions = ['Urgente', '30 dias', '60 dias', '90 dias', 'Mais de 90 dias']

const referralOptions = ['Google', 'Indicação', 'LinkedIn', 'Instagram', 'GitHub', 'Outro']

const inputClass =
  'w-full rounded-lg border border-outline-variant bg-surface-container-lowest p-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary-container/20'
const labelClass = 'text-label-md font-label-md text-on-surface-variant'
const sectionClass = 'form-card rounded-xl border border-outline-variant/20 bg-surface-container p-md'
const sectionHeadingClass = 'mb-md flex items-center gap-xs text-headline-sm font-headline-sm'

export function Quote() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<QuoteData>({
    name: '',
    company: '',
    email: '',
    whatsapp: '',
    role: '',
    projectType: '',
    projectName: '',
    need: '',
    features: [],
    status: '',
    budget: 'Prefiro conversar primeiro',
    start: 'Imediatamente',
    deadline: 'Urgente',
    referral: 'Google',
    notes: '',
    attachment: '',
  })

  function handleChange(name: string, value: string | string[]) {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleFeatureChange(feature: string, checked: boolean) {
    setFormData((prev) => ({
      ...prev,
      features: checked ? [...prev.features, feature] : prev.features.filter((f) => f !== feature),
    }))
  }

  function handleAttachmentChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] || null
    setFormData((prev) => ({ ...prev, attachment: file?.name || '' }))
  }

  function validateForm(): string | null {
    if (!formData.name.trim()) return 'Nome completo é obrigatório'
    if (!formData.email.trim()) return 'E-mail corporativo é obrigatório'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'E-mail inválido'
    if (!formData.whatsapp.trim()) return 'WhatsApp é obrigatório'
    if (!formData.projectType) return 'Tipo de projeto é obrigatório'
    if (!formData.need.trim()) return 'Descrição da necessidade é obrigatória'
    if (!formData.status) return 'Situação atual é obrigatória'
    if (!formData.budget) return 'Orçamento estimado é obrigatório'
    if (!formData.start) return 'Previsão de início é obrigatória'
    if (!formData.deadline) return 'Prazo esperado é obrigatório'
    if (!formData.referral) return 'Como conheceu a Olezele Labs é obrigatório'
    return null
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)

    try {
      await api.quotes.create(formData)
      setSubmitted(true)
      setFormData({
        name: '',
        company: '',
        email: '',
        whatsapp: '',
        role: '',
        projectType: '',
        projectName: '',
        need: '',
        features: [],
        status: '',
        budget: 'Prefiro conversar primeiro',
        start: 'Imediatamente',
        deadline: 'Urgente',
        referral: 'Google',
        notes: '',
        attachment: '',
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar solicitação')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-xl">
      <div className="mb-xl text-center">
        <h1 className="mb-sm text-display-lg-mobile font-display-lg text-on-surface md:text-display-lg">
          Solicitar Orçamento
        </h1>
        <p className="mx-auto max-w-2xl text-body-lg font-body-lg tracking-normal text-on-surface-variant">
          Transforme suas ideias em realidade digital de alta performance. Preencha os detalhes abaixo e
          nossa equipe de engenharia entrará em contato com uma proposta personalizada.
        </p>
      </div>

      <form className="space-y-md" onSubmit={handleSubmit}>
        {submitted && (
          <div
            role="status"
            className="flex items-center gap-xs rounded-xl border border-primary/30 bg-primary-fixed/40 p-md text-on-surface"
          >
            <Icon name="check_circle" className="text-primary" filled />
            <p className="text-body-md">
              Recebemos sua solicitação! Nossa equipe entrará em contato em até 24h úteis.
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-center gap-xs rounded-xl border border-error/30 bg-error-container/40 p-md text-on-error-container"
          >
            <Icon name="error" className="text-error" filled />
            <p className="text-body-md">{error}</p>
          </div>
        )}

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="person" className="text-primary" filled />
            <h2>Dados de Contato</h2>
          </div>
          <div className="grid grid-cols-1 gap-md md:grid-cols-2">
            <div className="space-y-base">
              <label className={labelClass} htmlFor="quote-name">
                Nome completo*
              </label>
              <input
                id="quote-name"
                className={inputClass}
                placeholder="Como podemos te chamar?"
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
              />
            </div>
            <div className="space-y-base">
              <label className={labelClass} htmlFor="quote-company">
                Empresa
              </label>
              <input
                id="quote-company"
                className={inputClass}
                placeholder="Nome da sua organização"
                type="text"
                name="company"
                value={formData.company}
                onChange={(e) => handleChange('company', e.target.value)}
              />
            </div>
            <div className="space-y-base">
              <label className={labelClass} htmlFor="quote-email">
                E-mail corporativo*
              </label>
              <input
                id="quote-email"
                className={inputClass}
                placeholder="exemplo@empresa.com"
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
            <div className="space-y-base">
              <label className={labelClass} htmlFor="quote-whatsapp">
                WhatsApp*
              </label>
              <input
                id="quote-whatsapp"
                className={inputClass}
                placeholder="(00) 00000-0000"
                required
                type="tel"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
              />
            </div>
            <div className="space-y-base md:col-span-2">
              <label className={labelClass} htmlFor="quote-role">
                Cargo/Função
              </label>
              <input
                id="quote-role"
                className={inputClass}
                placeholder="Ex: Fundador, Gerente de TI, Diretor de Marketing"
                type="text"
                name="role"
                value={formData.role}
                onChange={(e) => handleChange('role', e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="category" className="text-primary" filled />
            <h2>Tipo de Projeto</h2>
          </div>
          <div className="grid grid-cols-2 gap-sm md:grid-cols-3">
            {projectTypes.map((type) => (
              <label key={type.value} className="group relative block cursor-pointer">
                <input
                  className="peer hidden"
                  type="radio"
                  name="projectType"
                  value={type.value}
                  checked={formData.projectType === type.value}
                  onChange={() => handleChange('projectType', type.value)}
                />
                <div className="rounded-lg border-2 border-transparent bg-surface-container-lowest p-sm text-center transition-all peer-checked:border-primary peer-checked:bg-primary-container/5 hover:bg-surface-container-high">
                  <Icon name={type.icon} className="mb-xs block text-primary-container" filled />
                  <span className="text-label-md font-medium">{type.label}</span>
                </div>
              </label>
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="description" className="text-primary" filled />
            <h2>Informações do Projeto</h2>
          </div>
          <div className="space-y-md">
            <div className="space-y-base">
              <label className={labelClass} htmlFor="quote-project-name">
                Nome do projeto
              </label>
              <input
                id="quote-project-name"
                className={inputClass}
                placeholder="Como chama seu projeto?"
                type="text"
                name="projectName"
                value={formData.projectName}
                onChange={(e) => handleChange('projectName', e.target.value)}
              />
            </div>
            <div className="space-y-base">
              <label className={labelClass} htmlFor="quote-need">
                Descreva sua necessidade*
              </label>
              <textarea
                id="quote-need"
                className={`${inputClass} resize-none`}
                placeholder="Explique o que deseja desenvolver, qual problema pretende resolver e como imagina o funcionamento da solução."
                required
                rows={5}
                name="need"
                value={formData.need}
                onChange={(e) => handleChange('need', e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="check_circle" className="text-primary" filled />
            <h2>Funcionalidades Desejadas</h2>
          </div>
          <div className="grid grid-cols-1 gap-sm md:grid-cols-2">
            {features.map((feature) => (
              <label key={feature} className="group flex cursor-pointer items-center gap-sm">
                <input
                  className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary-container"
                  type="checkbox"
                  name="features"
                  value={feature}
                  checked={formData.features.includes(feature)}
                  onChange={(e) => handleFeatureChange(feature, e.target.checked)}
                />
                <span className="text-body-md text-on-surface-variant transition-colors group-hover:text-on-surface">
                  {feature}
                </span>
              </label>
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="rocket_launch" className="text-primary" filled />
            <h2>Situação Atual</h2>
          </div>
          <div className="space-y-sm">
            {statuses.map((status) => (
              <label key={status} className="group flex cursor-pointer items-center gap-sm">
                <input
                  className="h-5 w-5 border-outline-variant text-primary focus:ring-primary-container"
                  type="radio"
                  name="status"
                  value={status}
                  checked={formData.status === status}
                  onChange={() => handleChange('status', status)}
                />
                <span className="text-body-md text-on-surface-variant transition-colors group-hover:text-on-surface">
                  {status}
                </span>
              </label>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          <section className={sectionClass}>
            <div className={sectionHeadingClass}>
              <Icon name="payments" className="text-primary" filled />
              <h2>Orçamento Estimado</h2>
            </div>
            <label className="sr-only" htmlFor="quote-budget">
              Orçamento estimado
            </label>
            <select
              id="quote-budget"
              className={inputClass}
              defaultValue="Prefiro conversar primeiro"
              name="budget"
              value={formData.budget}
              onChange={(e) => handleChange('budget', e.target.value)}
            >
              {budgetOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </section>
          <section className={sectionClass}>
            <div className={sectionHeadingClass}>
              <Icon name="calendar_today" className="text-primary" filled />
              <h2>Prazo e Início</h2>
            </div>
            <div className="space-y-md">
              <div className="space-y-base">
                <label className={labelClass} htmlFor="quote-start">
                  Quando deseja iniciar o projeto?
                </label>
                <select
                  id="quote-start"
                  className={inputClass}
                  defaultValue="Imediatamente"
                  name="start"
                  value={formData.start}
                  onChange={(e) => handleChange('start', e.target.value)}
                >
                  {startOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-base">
                <label className={labelClass} htmlFor="quote-deadline">
                  Prazo esperado para entrega
                </label>
                <select
                  id="quote-deadline"
                  className={inputClass}
                  defaultValue="Urgente"
                  name="deadline"
                  value={formData.deadline}
                  onChange={(e) => handleChange('deadline', e.target.value)}
                >
                  {deadlineOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>
        </div>

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="upload_file" className="text-primary" filled />
            <h2>Anexar Documentos</h2>
          </div>
          <div className="group cursor-pointer rounded-xl border-2 border-dashed border-outline-variant/50 p-lg text-center transition-all hover:border-primary hover:bg-surface-container-high">
            <input
              className="hidden"
              id="quote-file"
              type="file"
              name="attachment"
              accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
              onChange={handleAttachmentChange}
              disabled={loading}
            />
            <label className="cursor-pointer" htmlFor="quote-file">
              <Icon
                name="cloud_upload"
                className="mb-sm block text-4xl text-outline transition-transform group-hover:scale-110"
              />
              <p className="text-body-md font-medium text-on-surface">
                Clique para enviar ou arraste arquivos
              </p>
              <p className="mt-base text-label-sm text-on-surface-variant">
                Briefing, Protótipos, PDF, PNG, JPG (Máx. 10MB)
              </p>
            </label>
            {formData.attachment && (
              <p className="mt-sm text-label-md text-on-surface-variant">
                Arquivo selecionado: <span className="font-medium">{formData.attachment}</span>
              </p>
            )}
          </div>
        </section>

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="explore" className="text-primary" filled />
            <h2>Como conheceu a Olezele Labs?</h2>
          </div>
          <label className="sr-only" htmlFor="quote-referral">
            Como conheceu a Olezele Labs?
          </label>
          <select
            id="quote-referral"
            className={inputClass}
            defaultValue="Google"
            name="referral"
            value={formData.referral}
            onChange={(e) => handleChange('referral', e.target.value)}
          >
            {referralOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </section>

        <section className={sectionClass}>
          <div className={sectionHeadingClass}>
            <Icon name="notes" className="text-primary" filled />
            <h2>Informações Adicionais</h2>
          </div>
          <label className="sr-only" htmlFor="quote-notes">
            Informações adicionais
          </label>
          <textarea
            id="quote-notes"
            className={`${inputClass} resize-none`}
            placeholder="Existe alguma informação importante que devemos saber antes de elaborar a proposta?"
            rows={3}
            name="notes"
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
          />
        </section>

        <div className="py-lg">
          <button
            className="flex w-full items-center justify-center gap-sm rounded-xl bg-primary-container py-md text-headline-sm font-headline-sm text-on-primary-container shadow-lg shadow-primary-container/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            type="submit"
            disabled={loading}
          >
            <span>{loading ? 'Enviando...' : 'Solicitar Orçamento'}</span>
            <Icon name="send" />
          </button>
          <p className="mt-md text-center text-label-sm text-on-surface-variant">
            Ao enviar, você concorda com nossa Política de Privacidade. Entraremos em contato em até 24h
            úteis.
          </p>
        </div>
      </form>
    </div>
  )
}
