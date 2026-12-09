# Memória do projeto — Jatobá Expedições

Leia este arquivo ao retomar uma tarefa neste repositório. Mantenha-o curto: decisões duráveis e o último estado útil, sem copiar código ou histórico completo.

## Projeto

- Site React 19 + TypeScript + Vite, com Tailwind CSS 4 e lucide-react.
- Aplicação principal em `src/`; dados de roteiros e atrativos em `src/data/jatobaData.ts`; mídia pública em `public/images/` e `public/media/`.
- Scripts principais: `npm run dev`, `npm run build`, `npm run lint`.
- Repositório oficial: `https://github.com/cmourao11/jatoba-expedicoes`; branch de trabalho/publicação: `main`.
- Produto: agência de expedições 4x4 no Jalapão, Tocantins. Comunicação em português brasileiro. Marca usa verde/teal, terracota e dourado, com fundos claros.

## Regras de trabalho

- Antes de alterar roteiros, diferencie fatos confirmados no material fornecido de conteúdo inferido. Não invente paradas, refeições, horários ou inclusões; sinalize lacunas.
- Ao usar imagens/vídeos, confirme o arquivo e sua relação com o atrativo antes de atribuí-lo. Prefira mídias locais em `public/` e caminhos relativos compatíveis com o site.
- Preserve responsividade mobile e acessibilidade (controles com rótulos, teclado e respeito a movimento reduzido).
- Não fazer commit/push sem pedido explícito. Quando pedido, revisar `git status`, validar a mudança e confirmar o destino remoto antes de publicar.
- Não rodar testes/build por padrão; faça isso quando o usuário pedir verificação ou quando for necessário para concluir uma alteração solicitada.

## Estado mais recente conhecido — 2026-12-08

- Último commit publicado: `c083421` (`Add per-itinerary photo and video galleries`), branch `main` sincronizada com `origin/main` em 2026-12-08.
- Cada card de roteiro agora abre sua própria galeria. `ExpeditionGalleryModal.tsx` mostra capa, arte/fotos associadas e vídeos relevantes; inclui miniaturas, navegação por setas, Escape, foco contido/restaurado, controles nativos de vídeo e bloqueio do scroll de fundo.
- `ExpeditionCard.tsx`, `ExpeditionExplorer.tsx` e `App.tsx` conectam o botão evidente “Ver fotos e vídeos” de cada capa ao modal. A galeria geral continua mostrando a coleção completa.
- `npm run build` passou depois das mudanças, incluindo TypeScript, cliente, SSR e Clickmax. Push confirmado para `https://github.com/cmourao11/jatoba-expedicoes`; árvore limpa após publicar.

## Atualização desta memória

Ao concluir cada tarefa relevante, atualize apenas “Estado mais recente conhecido”: data, resumo do que mudou, arquivos afetados, validação executada e estado de commit/push. Substitua o estado anterior em vez de acumular diário. Registre decisões permanentes em “Regras de trabalho” somente quando forem realmente reutilizáveis.
