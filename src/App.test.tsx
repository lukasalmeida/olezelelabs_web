import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

// Mock the API service before importing App
vi.mock('./services/api', () => ({
  api: {
    projects: {
      getAll: vi.fn().mockResolvedValue([
        {
          id: '1',
          slug: 'nextlevel-commerce',
          name: 'NextLevel Commerce',
          category: 'E-commerce',
          tags: ['PHP', 'React'],
          cardImage: '/images/projects/nextlevel-commerce.png',
          featureImage: '/images/home/portfolio-nextlevel.png',
          heroImage: '/images/projects/nextlevel-hero.png',
          summary: 'Test summary',
          description: 'Test description',
          challenge: 'Test challenge',
          solution: 'Test solution',
          results: [{ value: '+300%', label: 'Conversão' }],
          stack: ['React', 'Node.js'],
          duration: '6 Meses',
          role: 'Full-stack',
          gallery: [],
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z',
        },
      ]),
      getBySlug: vi.fn().mockImplementation((slug: string) => 
        Promise.resolve({
          id: '1',
          slug,
          name: 'NextLevel Commerce',
          category: 'E-commerce',
          tags: ['PHP', 'React'],
          cardImage: '/images/projects/nextlevel-commerce.png',
          featureImage: '/images/home/portfolio-nextlevel.png',
          heroImage: '/images/projects/nextlevel-hero.png',
          summary: 'Test summary',
          description: 'Test description',
          challenge: 'Test challenge',
          solution: 'Test solution',
          results: [{ value: '+300%', label: 'Conversão' }],
          stack: ['React', 'Node.js'],
          duration: '6 Meses',
          role: 'Full-stack',
          gallery: [],
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z',
        })
      ),
    },
    quotes: {
      create: vi.fn().mockResolvedValue({
        message: 'Solicitação de orçamento recebida com sucesso!',
        quote: { id: '1', createdAt: '2024-01-01T00:00:00.000Z' },
      }),
    },
  },
}))

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('App', () => {
  it('renders the home page with the main headline and services', () => {
    renderAt('/')

    expect(
      screen.getByRole('heading', { level: 1, name: /transformamos ideias em soluções digitais/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /soluções para o futuro/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /stack tecnológica/i })).toBeInTheDocument()
  })

  it('navigates from the home page to the portfolio page', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(screen.getByRole('link', { name: /ver portfólio/i }))

    expect(screen.getByRole('heading', { level: 1, name: /nosso portfólio/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /nextlevel commerce/i })).toBeInTheDocument()
  })

  it('renders the project details for a known case', async () => {
    renderAt('/portfolio/nextlevel-commerce')

    expect(
      await screen.findByRole('heading', { level: 1, name: /nextlevel commerce/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/resultados impactantes/i)).toBeInTheDocument()
    expect(screen.getByText('+300%')).toBeInTheDocument()
  })

  it('submits the quote form and confirms the request', async () => {
    const user = userEvent.setup()
    renderAt('/orcamento')

    await user.type(screen.getByLabelText(/nome completo/i), 'Maria Silva')
    await user.type(screen.getByLabelText(/e-mail corporativo/i), 'maria@empresa.com')
    await user.type(screen.getByLabelText('WhatsApp*'), '11999999999')
    await user.type(
      screen.getByLabelText(/descreva sua necessidade/i),
      'Preciso de uma plataforma de gestão.',
    )
    await user.click(screen.getByRole('button', { name: /solicitar orçamento/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/recebemos sua solicitação/i)
  })

  it('shows a not found page for unknown routes', () => {
    renderAt('/rota-inexistente')

    expect(screen.getByRole('heading', { name: /página não encontrada/i })).toBeInTheDocument()
  })
})