# Casa Oficina — MVP Front-end

Casa Oficina é uma aplicação React responsiva para descobrir e reservar oficinas criativas presenciais. O MVP transforma uma curiosidade em uma inscrição simples, com catálogo de experiências, filtros, horários e confirmação visual.

## O que foi construído

A página inicial apresenta a proposta da Casa Oficina, oficinas em destaque e o passo a passo da experiência. A página `/oficinas` reúne o catálogo com busca por nome ou técnica, filtros por categoria, loading state e mensagem contextual quando nenhum resultado é encontrado. A página `/reservar` permite selecionar oficina, data, turno e dados de contato; a reserva é simulada e termina em uma confirmação dentro da própria interface.

O projeto demonstra componentização com `Header`, `PrimaryButton`, `WorkshopCard`, `SearchBox`, `InfoTip`, `LoadingState`, `EmptyState`, `SelectField`, `Toast`, `TrustStrip` e `Footer`. A navegação usa Wouter e contempla `/`, `/oficinas`, `/reservar`, `/reservar/:workshopId`, `/404` e o fallback para URLs inexistentes.

## Como executar localmente

Tenha Node.js 18+ e pnpm instalados. Na raiz do projeto, execute:

```bash
pnpm install
pnpm dev
```

Abra `http://localhost:3000` no navegador. Não abra `index.html` diretamente com duplo clique: como esta é uma aplicação React/Vite, ela precisa do servidor de desenvolvimento para carregar os módulos TypeScript e o roteamento.

Para validar o projeto e gerar o build estático:

```bash
pnpm check
pnpm build:static
```

## Estrutura principal

- `src/pages/` contém as páginas e rotas.
- `src/components/WorkshopUI.tsx` contém os componentes reutilizáveis.
- `src/data/workshops.ts` contém oficinas, categorias, datas e turnos simulados.
- `src/index.css` contém a direção visual e o layout responsivo.
- `public/routes.json` lista as rotas da aplicação.
- `requirements.md` e `architecture.md` registram os requisitos e as decisões de design.

## Dados simulados

Este MVP não depende de API, banco ou autenticação reais. Os dados de oficinas ficam em arquivos locais e o carregamento do catálogo usa um pequeno atraso proposital para demonstrar feedback visual. A confirmação da reserva é demonstrativa e não persiste inscrições.
