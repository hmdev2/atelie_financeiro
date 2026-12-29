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
