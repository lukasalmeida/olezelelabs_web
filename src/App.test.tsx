import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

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

  it('renders the project details for a known case', () => {
    renderAt('/portfolio/nextlevel-commerce')

    expect(
      screen.getByRole('heading', { level: 1, name: /nextlevel commerce/i }),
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
