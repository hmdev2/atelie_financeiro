# Validação da fundação

MvpSchemaEvolutionTest usa SQLite isolado de testes. Simula o esquema anterior à extensão, cria registros fictícios, aplica a extensão e verifica que os dados permanecem disponíveis.

A suíte completa também cobre a criação de uma base nova com as migrations e os relacionamentos existentes. Execute php artisan test, npm.cmd run build e npx.cmd tsc --noEmit.
CatalogWorkflowTest cobre preço sugerido, edição, pesquisa, arquivamento, duplicidade de configurações e preservação de preços históricos.
