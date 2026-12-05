# Olezele Labs - Front-end

Front-end estático da Olezele Labs, software house. Construído com React + TypeScript + Vite.

Este repositório contém apenas o front. O backend será implementado em um repositório separado.

## Status

Versão estática inicial, sem estilo. A estilização será aplicada no próximo passo com base no `design.md`.

## Scripts

- `npm run dev` - inicia o servidor de desenvolvimento
- `npm run build` - gera a build de produção em `dist/`
- `npm run preview` - preview da build de produção
- `npm run lint` - executa o linter

## Docker

Build da imagem:

```bash
docker build -t olezelelabs-web .
```

Execução do container:

```bash
docker run -p 80:80 olezelelabs-web
```

## Estrutura

```text
.
├── Dockerfile
├── README.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
├── .oxlintrc.json
└── src
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    └── App.css
```

## Licença

Private - Olezele Labs
