const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

function buildUrl(endpoint: string): string {
  // Se VITE_API_URL=/api (produção), endpoint já inclui /projects -> /api/projects
  // Se VITE_API_URL=http://localhost:3000/api/v1 (dev), endpoint /projects -> http://localhost:3000/api/v1/projects
  if (API_BASE_URL.startsWith("http")) {
    return `${API_BASE_URL}${endpoint}`;
  }
  // Relative path (production with nginx proxy)
  return `${API_BASE_URL}${endpoint}`;
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = buildUrl(endpoint);

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export interface ProjectResult {
  value: string;
  label: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  tags: string[];
  cardImage: string;
  featureImage: string;
  heroImage: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  results: ProjectResult[];
  stack: string[];
  duration: string;
  role: string;
  gallery: ProjectImage[];
  createdAt: string;
  updatedAt: string;
}

export interface QuoteData {
  name: string;
  company?: string;
  email: string;
  whatsapp: string;
  role?: string;
  projectType: string;
  projectName?: string;
  need: string;
  features: string[];
  status: string;
  budget: string;
  start: string;
  deadline: string;
  referral: string;
  notes?: string;
  attachment?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon: string | null;
  level: number;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuoteResponse {
  message: string;
  quote: {
    id: string;
    createdAt: string;
  };
}

export const api = {
  projects: {
    getAll: () => fetchApi<Project[]>("/projects"),
    getBySlug: (slug: string) => fetchApi<Project>(`/projects/${slug}`),
  },
  skills: {
    getAll: (category?: string) => {
      const endpoint = category
        ? `/skills?category=${encodeURIComponent(category)}`
        : "/skills";
      return fetchApi<Skill[]>(endpoint);
    },
  },
  quotes: {
    create: (data: QuoteData) => fetchApi<QuoteResponse>("/quotes", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  },
};