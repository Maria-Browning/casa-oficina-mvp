# Arquitetura e direção visual — Casa Oficina

## Design Movement
Editorial craft contemporâneo: uma agenda cultural de bairro com textura de papel, tipografia expressiva e energia de ateliê.

## Princípios
- Descoberta com personalidade: cada oficina parece uma pequena história, não uma linha de catálogo.
- Clareza prática: preço, duração, nível e vagas aparecem antes da decisão.
- Calor de comunidade: linguagem próxima, cores terrosas e sinais de autoria.
- Progressão tranquila: a reserva revela o próximo passo sem sobrecarregar a pessoa.

## Cor e tipografia
A base é tinta escura `#23302D`, que dá contraste e caráter. O fundo papel `#FAF7F0` remete a cadernos e materiais impressos. Terracota `#D7654A` é a assinatura da Casa Oficina, usada em CTAs e orientação. Mostarda `#E9B949`, verde sálvia `#DCE8D9` e azul cerâmica `#DDE8ED` diferenciam categorias.

A interface usa DM Sans para leitura e labels. Headlines usam Playfair Display para trazer uma voz editorial, manual e memorável. A escala privilegia títulos compactos, corpo confortável e microcopy direta.

## Layout
A home combina hero assimétrico, uma “fita” de categorias e cards de oficinas em composição editorial. O catálogo prioriza busca e filtro no topo. O agendamento usa uma coluna principal de formulário e um resumo lateral que acompanha a escolha.

## Elementos de assinatura
- Wordmark “casa oficina” com marca de janela/asterisco.
- Etiquetas de nível e vagas em cápsulas de papel.
- Ilustrações abstratas CSS de ferramentas e materiais, evitando banco de imagens genérico.

## Interação
Cards sobem suavemente ao hover. Filtros mudam a contagem e exibem empty state. Na reserva, a seleção atualiza o resumo lateral e a barra de etapas; a confirmação cria um toast e uma tela de sucesso. Transições ficam entre 180 e 240ms.

## Arquitetura técnica
React + TypeScript + Wouter + Tailwind CSS. `src/data/workshops.ts` é a fonte de dados simulados. Componentes ficam em `src/components/WorkshopUI.tsx`; páginas ficam em `src/pages/`. A infraestrutura de servidor e banco do starter permanece desativada.
