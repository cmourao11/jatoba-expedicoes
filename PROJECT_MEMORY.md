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

- Último estado publicado antes da alteração atual: commit `0c1b34b`, branch `main` sincronizada com `origin/main`.
- Sequência dos pacotes é sempre 2, 3, 4 e 5 dias em toda a interface: array `EXPEDITIONS` nessa ordem; `ExpeditionExplorer` ordena por duração; comparação e seletor de orçamento usam a mesma ordem; orçamento inicia em 2 dias. Removida a pontuação antiga de destaque.
- As galerias geral e individuais avançam fotos e vídeos a cada 3 segundos, com controle de pausa/reprodução. A galeria geral só avança enquanto visível; movimento reduzido desliga a reprodução automática; vídeos são silenciados durante autoplay.
- A intro usa `public/images/jatoba-logo-oficial.png`, recorte transparente da marca oficial fornecida na arte do roteiro de 5 dias. Cada card de pacote continua abrindo sua própria galeria em `ExpeditionGalleryModal.tsx`.
- A intro aparece a cada carregamento da página; pular ou esperar o encerramento só afeta o carregamento atual. Não usa mais `sessionStorage` ou `localStorage`.
- `npm run build` passou após essa alteração, incluindo cliente, SSR e Clickmax. A mudança foi commitada; conferir se o projeto continua limpo após commit.

## Atualização desta memória

Ao concluir cada tarefa relevante, atualize apenas “Estado mais recente conhecido”: data, resumo do que mudou, arquivos afetados, validação executada e estado de commit/push. Substitua o estado anterior em vez de acumular diário. Registre decisões permanentes em “Regras de trabalho” somente quando forem realmente reutilizáveis.
