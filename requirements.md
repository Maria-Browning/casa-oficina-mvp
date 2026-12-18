# Requisitos do MVP — Casa Oficina

## Conceito
Casa Oficina é uma plataforma front-end para descobrir e reservar oficinas criativas presenciais. A proposta é transformar uma busca por atividade em uma inscrição simples e acolhedora.

## Páginas e rotas
- `/` — página inicial com proposta de valor, oficinas em destaque e chamadas para ação.
- `/oficinas` — catálogo pesquisável de oficinas com filtros por categoria.
- `/reservar` — fluxo de reserva com seleção de oficina, data, turma, dados da pessoa e confirmação.
- `/reservar/:workshopId` — reserva com a oficina pré-selecionada.
- `/404` e fallback — página para URLs inexistentes.

## Componentização
A interface deve reutilizar pelo menos quatro componentes: cabeçalho, navegação, label editorial, botões, cards de oficina, busca, filtros, campos de seleção, stepper, alertas/toasts, estados de loading/empty e rodapé.

## Interatividade e usabilidade
- Usar React com props, estado e hooks como `useState`, `useEffect` e `useMemo`.
- Usar Wouter como biblioteca equivalente ao React Router, com `useLocation`, `useParams` e `useSearch`.
- Simular requisições com dados locais em `src/data/workshops.ts` e estados de carregamento.
- Exibir feedback de validação, sucesso, erro, loading e nenhum resultado.
- Oferecer dicas explicativas em elementos de interface e layout responsivo para desktop, tablet e celular.

## Entrega técnica
- README com título, descrição, instalação, comandos e estrutura.
- Organização clara de pastas e nomenclatura consistente.
- Manifesto de rotas em `public/routes.json`.
- Projeto somente front-end nesta etapa; não depende de servidor ou banco reais.
