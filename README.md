# Olezele Labs - Front-end

Front-end estático da Olezele Labs, software house. Construído com React + TypeScript + Vite.

Este repositório contém apenas o front. O backend será implementado em um repositório separado.

## Status

Landing page "Em breve" com identidade visual baseada no design system Aura Kinetic, gerado no Stitch.

## Scripts

- `npm run dev` - inicia o servidor de desenvolvimento
- `npm run build` - gera a build de produção em `dist/`
- `npm run preview` - preview da build de produção
- `npm run lint` - executa o linter
- `npm run test` - executa os testes

## Docker

Build da imagem:

```bash
docker build -t olezelelabs-web .
```

Execução do container:

```bash
docker run -p 80:80 olezelelabs-web
```

No Compose de produção, a porta do host é configurável pela variável `WEB_PORT`
(padrão `8081`). Defina uma porta livre no ambiente do Dokploy se necessário.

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
├── vitest.config.ts
├── public
│   └── favicon.svg
└── src
    ├── main.tsx
    ├── App.tsx
    ├── App.test.tsx
    ├── index.css
    ├── App.css
    └── test
        └── setup.ts
```

## Licença

Private - Olezele Labs
