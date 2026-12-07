import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(cleanup)

Object.defineProperty(window, 'scrollTo', { value: vi.fn(), writable: true })
Object.defineProperty(Element.prototype, 'scrollIntoView', { value: vi.fn(), writable: true })

// Mock fetch globally as fallback
vi.stubGlobal('fetch', vi.fn(async (url: string) => {
  if (url.includes('/api/projects') && !url.includes('/projects/')) {
    return {
      ok: true,
      json: async () => [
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
      ],
    }
  }
  if (url.includes('/api/projects/nextlevel-commerce')) {
    return {
      ok: true,
      json: async () => ({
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
      }),
    }
  }
  if (url.includes('/api/quotes')) {
    return {
      ok: true,
      json: async () => ({
        message: 'Solicitação de orçamento recebida com sucesso!',
        quote: { id: '1', createdAt: '2024-01-01T00:00:00.000Z' },
      }),
    }
  }
  return {
    ok: false,
    json: async () => ({ error: 'Not found' }),
  }
}))