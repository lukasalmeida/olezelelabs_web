import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the coming soon headline and notification form', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /software sob medida está chegando/i }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText(/seu e-mail/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /avise-me/i })).toBeInTheDocument()
  })

  it('confirms the subscription and clears the email field', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText(/seu e-mail/i)
    await user.type(input, 'contato@olezelelabs.com')
    await user.click(screen.getByRole('button', { name: /avise-me/i }))

    expect(screen.getByText(/obrigado! você receberá nosso aviso em breve/i)).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  it('keeps the helper message when the email is empty', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /avise-me/i }))

    expect(screen.getByText(/sem spam/i)).toBeInTheDocument()
  })
})
