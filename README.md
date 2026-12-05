# Olezele Labs - Front-end

Front-end estático da Olezele Labs, software house. Construído com React + TypeScript + Vite.

Este repositório contém apenas o front. O backend será implementado em um repositório separado.

## Status

Site institucional completo com identidade visual baseada no design system Aura Kinetic, gerado no Stitch.
Implementa as páginas Home, Portfólio, Detalhes do Projeto e Solicitar Orçamento, com navegação via React Router.

## Rotas

- `/` - Home
- `/portfolio` - Portfólio
- `/portfolio/:slug` - Detalhes do projeto
- `/orcamento` - Formulário de orçamento

O build do Nginx usa `try_files` para redirecionar rotas do SPA para `index.html`.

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
├── nginx.conf
├── README.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── .gitignore
├── .oxlintrc.json
├── public
│   ├── favicon.svg
│   └── images
└── src
    ├── main.tsx
    ├── App.tsx
    ├── App.test.tsx
    ├── index.css
    ├── components
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── Icon.tsx
    │   └── Layout.tsx
    ├── data
    │   └── projects.ts
    ├── pages
    │   ├── Home.tsx
    │   ├── NotFound.tsx
    │   ├── Portfolio.tsx
    │   ├── ProjectDetails.tsx
    │   └── Quote.tsx
    └── test
        └── setup.ts
```

## Licença

Private - Olezele Labs
