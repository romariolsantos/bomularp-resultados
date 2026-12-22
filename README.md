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

## Rondônia — 11/12/2026

`ro/comparacao-evolutivos/index.html`: 30 execuções novas, 30 históricas e referência parcial do método exato; certificados estritos e aceitos a 0,001% aparecem separados. `ro/solucao-intermediaria/index.html`: solução intermediária auditada, semente 1026, com 28 fixas e 3 MMUs. Mapas mostram indicadores no município de residência das usuárias.

## Comparação CE — 11/12/2026

`ce/comparacao-evolutivos/index.html` compara 30 execuções históricas, 30 da indireta corrigida e 30 da explícita ajustada. Campanha concluída, 30 pares sem falhas, sementes 1000–1029. Inclui hipervolume, cobertura, tempos e testes exploratórios/pareados. A associação Exec/semente do histórico não foi inferida. `ce/solucao-intermediaria/index.html` abre uma solução auditada da união final.

## Bahia — atualização final de 12/12/2026

`ba/comparacao-evolutivos/index.html`: 30 execuções ajustadas, 30 do controle explícito anterior e 30 históricas do artigo. A solução aberta em `ba/solucao-intermediaria/index.html` foi selecionada da união final e auditada. Não houve publicação remota automática.


## MT e TO — resultados finais de 13/12/2026

Instâncias A, baseline; 30 sementes 1000–1029 por método, orçamento de um milhão de avaliações. Relatórios comparativos da versão explícita ajustada com a campanha consolidada, referência parcial do método exato e soluções intermediárias auditadas.

- `mt/comparacao-evolutivos/index.html` e `mt/solucao-intermediaria/index.html`.
- `to/comparacao-evolutivos/index.html` e `to/solucao-intermediaria/index.html`.

Os tempos usam máquinas diferentes e não representam um ensaio controlado de velocidade. A referência exata é parcial; não é uma fronteira ótima completa. Os mapas atribuem a cor ao município de residência das usuárias. Os novos relatórios estão preparados localmente; a publicação no GitHub continua sendo uma etapa separada.


## ES — inicialização própria, 17/12/2026

`es/inicializacao-propria/index.html`: 30 execuções por grupo (artigo, explícita anterior e inicialização própria), referência exata parcial, Pareto, boxplots, indicadores e testes estatísticos. Ganho mediano de HV de 13,38% frente ao artigo; frente à explícita anterior, ganho de 0,096% sem significância após Holm. Os dados congelados e a proveniência acompanham o relatório.

## Atualizar pelo Git

Esta pasta é um repositório Git independente, conectado ao histórico de `romariolsantos/bomularp-resultados`, branch `main`. Não execute estes comandos na raiz do projeto Doutorado.

```bash
cd /home/assis/Documentos/Doutorado/Projeto/Moea/Bomularp2.0/bomularp-resultados
git pull --ff-only
git status
git add .
git commit -m "Atualiza relatórios de resultados"
git push origin main
```

Faça o `pull` antes de começar uma nova edição. Se já houver alterações locais, salve-as em um commit antes de atualizar. O envio usa a autenticação SSH do GitHub. Não coloque tokens ou senhas nos arquivos do portal. O GitHub Pages continua usando `main` e a raiz `/`, como na publicação existente.

Para atualizar apenas o relatório de ES a partir da análise local, execute na raiz de Bomularp2.0 `python3 analises/ES_propria_artigo_exato_20261217/atualizar_portal.py`; depois revise e envie pelo Git.


## CE — inicialização própria, atualização de 20/12/2026

`ce/inicializacao-propria/index.html` reúne a comparação mais recente entre a inicialização própria, a explícita anterior, as 30 execuções do artigo e a referência parcial do método exato. Inclui Pareto, boxplots, indicadores, testes estatísticos e dados congelados. O relatório anterior em `ce/comparacao-evolutivos/` e a solução em `ce/solucao-intermediaria/` foram preservados.

Para atualizar esse estudo a partir da análise local: `python3 analises/CE_propria_artigo_exato_20261217/atualizar_portal.py`, na raiz de Bomularp2.0. Depois revise e envie pelo Git conforme as instruções acima.

## Roraima — demonstração do método, 22/12/2026

[Do indivíduo ao Pareto](rr/demonstracao-metodo/index.html) acompanha a construção da população inicial de RR_A (baseline) e mostra cruzamento, mutação, reparo e VND com dois pais reais. Os sorteios foram registrados em uma reaplicação controlada. A semente 1000 encontrou três dos seis pontos certificados pelo modelo integrado na resolução testada de 1 metro em f₂. Os rastros da construção e dos operadores estão na pasta do relatório.

O [tour guiado de Roraima](rr/demonstracao-metodo/index.html?tour=1#populacao) passa por sete etapas e permite comparar seis registros da fronteira da execução original. A página completa também está disponível pelo cartão de Roraima.

A [solução intermediária de ES](es/solucao-intermediaria/index.html) vem da semente 1011 da campanha com inicialização própria. A página detalha o atendimento municipal, as rotas e a capacidade fixa e inclui o mapa de deslocamento por município de residência. A configuração foi auditada quanto à factibilidade.

## Comparação por método

A página inicial leva às comparações de BA, CE, ES, MT, RO, TO e RR. Cada gráfico usa as séries disponíveis do artigo, do NSGA-II da campanha mais recente selecionada e do modelo integrado, com um destaque para a solução intermediária auditada. As páginas indicam quando uma série está indisponível. O sequencial da BA fica fora da série do exato integrado. RR usa o piloto local da semente 1000.

Os arquivos `pareto_portal.json` identificam as séries exibidas. Os conjuntos históricos e os materiais originais permanecem disponíveis no repositório para reprodução. Os pontos do modelo exato são uma referência conhecida e podem incluir incumbentes com prova pendente, conforme indicado em cada relatório.
