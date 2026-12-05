import { describe, expect, it } from 'vitest'

const sources = import.meta.glob('./**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const [css] = Object.values(
  import.meta.glob('./index.css', {
    query: '?raw',
    import: 'default',
    eager: true,
  }) as Record<string, string>,
)

function readSourceFiles() {
  return Object.entries(sources)
    .filter(([file]) => !file.endsWith('.test.ts') && !file.endsWith('.test.tsx'))
    .map(([, source]) => source)
}

describe('styles', () => {
  it('does not use max-width utilities that collide with custom spacing tokens', () => {
    const spacingTokens = new Set(
      [...css.matchAll(/--spacing-([a-z0-9-]+):/g)].map((match) => match[1]),
    )

    const collisions = readSourceFiles().flatMap((source) =>
      [...source.matchAll(/max-w-([a-z0-9-]+)/g)]
        .map((match) => match[1])
        .filter((token) => spacingTokens.has(token)),
    )

    expect(collisions).toEqual([])
  })
})
