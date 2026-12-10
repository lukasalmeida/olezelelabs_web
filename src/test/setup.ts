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

const mockSkills = [
  {
    id: '1',
    name: 'PHP',
    category: 'Backend',
    icon: null,
    level: 5,
    description: 'Server-side development',
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    name: 'JavaScript',
    category: 'Frontend',
    icon: null,
    level: 5,
    description: 'Client-side interactivity',
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
]

// Mock the API service at the path used by pages (../services/api from src/pages/)
// Since setup.ts is in src/test/, the path from pages perspective is ../services/api
// But we need to mock it at the actual module location
vi.mock('./services/api', () => ({
  api: {
    projects: {
      getAll: vi.fn().mockResolvedValue(mockProjects),
      getBySlug: vi.fn().mockImplementation((slug: string) => 
        Promise.resolve(mockProjects.find(p => p.slug === slug) || mockProjects[0])
      ),
    },
    skills: {
      getAll: vi.fn().mockResolvedValue(mockSkills),
    },
    quotes: {
      create: vi.fn().mockResolvedValue({
        message: 'Solicitação de orçamento recebida com sucesso!',
        quote: { id: '1', createdAt: '2024-01-01T00:00:00.000Z' },
      }),
    },
  },
}))

// Also mock at the path relative to test file
vi.mock('../services/api', () => ({
  api: {
    projects: {
      getAll: vi.fn().mockResolvedValue(mockProjects),
      getBySlug: vi.fn().mockImplementation((slug: string) => 
        Promise.resolve(mockProjects.find(p => p.slug === slug) || mockProjects[0])
      ),
    },
    skills: {
      getAll: vi.fn().mockResolvedValue(mockSkills),
    },
    quotes: {
      create: vi.fn().mockResolvedValue({
        message: 'Solicitação de orçamento recebida com sucesso!',
        quote: { id: '1', createdAt: '2024-01-01T00:00:00.000Z' },
      }),
    },
  },
}))