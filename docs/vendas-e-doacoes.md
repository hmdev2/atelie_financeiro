# Vendas e doações

O registro cria a movimentação e os itens na mesma transação de banco. O backend calcula valores em centavos e grava os títulos, descrições e preços históricos nos itens.

Originais têm quantidade 1 e ficam indisponíveis enquanto houver uma movimentação não cancelada. A disponibilidade é derivada dos itens. Reproduções exigem uma configuração ativa da própria obra e aceitam quantidades positivas.

Vendas permitem ajustar o preço unitário e registrar pagamento integral. Doações possuem valores zero e nenhum estado de pagamento. Cancelar preserva os itens e a data de pagamento, liberando os originais para novo registro.

As páginas Vendas e Doações oferecem filtros por data e situação, paginação e acesso aos detalhes. O formulário sugere preços do catálogo e permite ajustá-los na venda. Pagamentos integrais e cancelamentos são confirmados nos detalhes. Para corrigir itens, cancele e registre novamente.

O registro adquire a trava de escrita do SQLite antes de consultar a disponibilidade. Em bancos com bloqueio de linhas, as obras são bloqueadas em ordem de ID. A operação é revertida quando um item é inválido. Totais exibidos no formulário são estimativas e os valores persistidos são calculados no servidor.
