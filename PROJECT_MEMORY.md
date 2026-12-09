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

- Último commit publicado: `4e18f22` (`Make intro jeep cross the mobile viewport`), branch `main` sincronizada com `origin/main` em 2026-12-09.
- Sequência dos pacotes em todos os usos: 2, 3, 4 e 5 dias. Lista, comparação e seletor de orçamento usam essa ordem; o orçamento começa no pacote de 2 dias.
- Galerias geral e individuais avançam fotos e vídeos a cada 3 segundos, com pausa/reprodução. A galeria geral só avança enquanto visível; movimento reduzido desliga autoplay; vídeos ficam mudos durante autoplay.
- A intro roda em cada carregamento, sem gravar estado de conclusão/pulo no armazenamento do navegador.
- A marca da intro usa o mesmo `public/favicon.svg` e o wordmark JATOBÁ EXPEDIÇÕES do cabeçalho. O arquivo de logo recortado que estava em `public/images/` foi removido por não ser a marca exata exibida na barra.
- O jipe da intro atravessa o viewport da esquerda para a direita, entrando e saindo completamente da tela; as posições são responsivas e não combinam translação de keyframe com a centralização Tailwind. Para `prefers-reduced-motion`, fica centralizado sem animação.
- Build passou; push confirmado para o repositório oficial; árvore de trabalho limpa após publicar.

## Atualização desta memória

Ao concluir cada tarefa relevante, atualize apenas “Estado mais recente conhecido”: data, resumo do que mudou, arquivos afetados, validação executada e estado de commit/push. Substitua o estado anterior em vez de acumular diário. Registre decisões permanentes em “Regras de trabalho” somente quando forem realmente reutilizáveis.
