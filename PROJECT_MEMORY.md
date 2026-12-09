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

- Último commit publicado: `7615b57` (`Complete Jalapao itinerary and media gallery`), branch `main`, sincronizada com `origin/main` em 2026-12-08.
- Commit contém a galeria, roteiro de cinco dias conferido pela arte original, correção visual do Fervedouro Jatobá e intro cinematográfica de jipe.
- A galeria navegável em `src/components/MediaGallery.tsx` contém as artes e fotos de roteiro, fotos compartilhadas e quatro vídeos em `public/media/`; tem setas, indicadores, acessibilidade básica e controles nativos de vídeo.
- `src/data/jatobaData.ts` reflete a programação impressa dos cinco dias. Boia-cross está no dia 4; rafting opcional e chegada a Palmas às 18h constam no dia 5. A arte original foi conferida visualmente.
- `ATTRACTIONS` usa `public/images/fervedouro-jatoba-captura.jpg`, quadro do vídeo enviado do fervedouro. A intro em `JatobaIntro.tsx` e `index.css` dura cerca de 6,2 s e permite pular; pular ou concluir grava a escolha na sessão.
- Build de produção, SSR e geração Clickmax passaram com `npm run build` após `npm ci` (sem vulnerabilidades relatadas pelo npm).
- Build passou; push confirmado para `https://github.com/cmourao11/jatoba-expedicoes`; árvore de trabalho limpa após publicar.

## Atualização desta memória

Ao concluir cada tarefa relevante, atualize apenas “Estado mais recente conhecido”: data, resumo do que mudou, arquivos afetados, validação executada e estado de commit/push. Substitua o estado anterior em vez de acumular diário. Registre decisões permanentes em “Regras de trabalho” somente quando forem realmente reutilizáveis.
