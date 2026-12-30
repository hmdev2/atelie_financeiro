# Fundação do catálogo

A migration de extensão adiciona preço sugerido opcional em centavos às obras, data de arquivamento a obras e configurações, e datas de cancelamento e pagamento às movimentações.

Registros existentes permanecem com os novos campos nulos. O preço sugerido é exigido para novos originais no formulário. Reproduções utilizam os preços das configurações. Arquivar preserva as referências e os snapshots. Movimentações canceladas permanecem no banco.

A data de pagamento representa o recebimento integral. Os indicadores futuros usarão a data da venda para vendas e recebimentos e a data da despesa para gastos.
O catálogo de aquarelas oferece pesquisa, paginação, criação, edição e arquivamento. Obras arquivadas aparecem pelo filtro de arquivadas. O tipo de uma obra utilizada não pode ser alterado.

Fine Art permite cadastrar combinações para reproduções ativas e alterar seu preço. A combinação de obra, papel, tamanho e moldura é única. A migration interrompe se encontrar duplicatas existentes. Arquivar uma obra também a exclui das opções para novas configurações.

## Operação

Em Aquarelas, use Cadastrar aquarela e selecione Original ou Reprodução. O preço sugerido é obrigatório para originais. Reproduções recebem preços em Fine Art. O filtro Ver arquivadas permite consultar obras arquivadas.

Em Fine Art, cadastre uma configuração para uma reprodução ativa. Papel, tamanho e moldura identificam a combinação. A edição altera o preço atual. Arquivar mantém os registros históricos e remove a configuração das opções futuras.

A exclusão física e a reativação não fazem parte destas etapas. Se uma obra já possui configurações ou itens, seu tipo não pode ser alterado. Movimentações e disponibilidade de originais serão implementadas na próxima etapa do MVP.

## Atualização do banco

Execute as migrations no banco local escolhido após realizar backup. A restrição de combinação única interrompe a migration se já houver duplicatas. Revise esses registros antes de prosseguir. A migration não elimina dados automaticamente.

## Imagens de aquarelas

O cadastro e a edição aceitam uma imagem opcional JPG, PNG ou WebP de até 50 MB. A prévia aparece no formulário. A listagem recorta a miniatura em um quadrado de 64 × 64 pixels. Clique nela para abrir a imagem inteira e use Fechar ou Escape para retornar.

As imagens ficam no disco local privado em `storage/app/private/artworks` na configuração padrão. A aplicação entrega as imagens pela rota autenticada `artworks.image`. Substituir uma imagem remove o arquivo anterior após salvar a nova referência. Arquivar a obra mantém a imagem disponível na consulta de arquivadas.

Após atualizar o código, execute `php artisan migrate` para adicionar a coluna opcional. Inclua o diretório de imagens no backup junto ao banco SQLite.

### Limites no ambiente local

No Windows, inicie a aplicação com ./scripts/start-dev.ps1. O script configura o PHP do servidor local com upload_max_filesize=50M, post_max_size=55M e a pasta temporária storage/framework/uploads. O comando php artisan serve sozinho pode usar os limites menores do php.ini instalado.

Se o servidor já estiver em execução, encerre-o com Ctrl+C e inicie pelo script para aplicar os limites. Em outros servidores, configure os limites equivalentes no PHP e no servidor HTTP. O formulário informa quando o arquivo ultrapassa 50 MB.
Se o banco em uso estiver em outro caminho, preserve-o ao iniciar o script com ./scripts/start-dev.ps1 -DatabasePath 'D:\dev\atelie_financeiro\database\database.sqlite'. Sem esse parâmetro, o script utiliza o banco de desenvolvimento em LocalAppData.

Quando o PHP rejeita um arquivo, o formulário informa a causa disponível. O código de erro do PHP e os limites efetivos são registrados em storage/logs/laravel.log, sem o nome do arquivo.
