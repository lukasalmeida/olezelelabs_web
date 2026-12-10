import { type Skill } from '../services/api'

const SKILL_COLOR_MAP: Record<string, string> = {
  php: 'bg-blue-500',
  javascript: 'bg-yellow-400',
  postgresql: 'bg-indigo-500',
  codeigniter: 'bg-red-500',
  html: 'bg-orange-500',
  css: 'bg-orange-500',
  'html5 / css3': 'bg-orange-500',
  apis: 'bg-green-500',
  rest: 'bg-green-500',
  'apis rest': 'bg-green-500',
  docker: 'bg-cyan-600',
  git: 'bg-black',
}

const DEFAULT_COLOR = 'bg-gray-500'

function getSkillColor(name: string): string {
  return SKILL_COLOR_MAP[name.toLowerCase()] ?? DEFAULT_COLOR
}

export interface SkillsSectionProps {
  skills: Skill[]
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="skills" className="bg-surface-container-high px-8 py-xl lg:px-xl">
      <div className="mx-auto max-w-container-max text-center">
        <h2 className="mb-xl text-headline-md font-headline-md">Stack Tecnológica</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <span
              key={skill.id}
              className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-6 py-3 text-label-md font-bold transition-colors duration-300 hover:border-primary"
            >
              {skill.icon ? (
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="h-5 w-5 rounded-full object-cover"
                />
              ) : (
                <span className={`h-2 w-2 rounded-full ${getSkillColor(skill.name)}`} />
              )}
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
