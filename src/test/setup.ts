import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(cleanup)

Object.defineProperty(window, 'scrollTo', { value: vi.fn(), writable: true })
Object.defineProperty(Element.prototype, 'scrollIntoView', { value: vi.fn(), writable: true })

const mockProjects = [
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
]

vi.mock('../services/api', () => ({
  api: {
    projects: {
      getAll: vi.fn().mockResolvedValue(mockProjects),
      getBySlug: vi.fn().mockImplementation((slug: string) => 
        Promise.resolve(mockProjects.find(p => p.slug === slug) || mockProjects[0])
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