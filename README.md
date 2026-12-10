# BOMULARP · Resultados

Portal estático de resultados científicos do BOMULARP. Preparado em 10/12/2026 para futura publicação em um repositório independente chamado `bomularp-resultados`.

## Abrir localmente

Abra `index.html` no navegador. O relatório da BA funciona com os arquivos desta pasta, sem instalar dependências. Os mapas e a interação municipal estão incorporados ao relatório.

## Conteúdo

- `index.html`: página inicial.
- `assets/estilo.css`: aparência da página inicial.
- `ba/solucao-intermediaria/index.html`: relatório de uma solução intermediária auditada.
- Na pasta do relatório: imagens e downloads JSON, GeoJSON e CSV.

O relatório é um retrato dos resultados de 10/12/2026, selecionado entre 16 execuções concluídas. A solução é factível e auditada; sua otimalidade não foi comprovada. Não é um painel de execução ao vivo. As cores representam o município de residência das usuárias.

## Publicar posteriormente no GitHub Pages

1. Crie um repositório independente `bomularp-resultados`.
2. Envie somente o conteúdo desta pasta para a raiz desse repositório, preservando os subdiretórios e `.nojekyll`.
3. Em Settings → Pages, selecione publicação por branch, branch `main`, pasta `/ (root)`.
4. Use o endereço informado pelo GitHub após a publicação.

Esta preparação não criou repositório remoto, não enviou arquivos e não alterou a configuração do repositório Doutorado. Todos os links internos são relativos e funcionam também sob o caminho do projeto no GitHub Pages.

## Dados e interpretação

Instância BA Base, demanda normal: 417 municípios, 224 equipamentos existentes e 79 adicionais. Solução da semente 1003, posição 57 do arquivo final (`index=56`), selecionada pelo centro dos objetivos normalizados da união não dominada de 16 execuções ajustadas. Proveniência registrada em `solucao.json`.

Limites municipais: IBGE, malha municipal da Bahia de 2024, simplificada para exibição. Os trajetos desenhados são esquemáticos; os objetivos usam as distâncias da instância. Downloads contêm dados agregados por município. O JSON de publicação preserva os resultados e substitui caminhos locais de origem por identificadores portáveis.

## Adicionar relatórios

Crie uma pasta por estado e estudo, mantenha seus arquivos associados e adicione um cartão na página inicial. Preserve a data e a identificação do experimento para que cada relatório continue reproduzível.
