# Modelagem do banco

`Artwork` contém título, descrição, tipo, dimensões e status. `ProductVariant` contém papel, tamanho, moldura, preço em centavos e estado ativo. `Transaction` contém tipo, data, nomes, método e estado de pagamento e notas. `TransactionItem` guarda referências, dados históricos, quantidade e valores. `ExpenseCategory` organiza `Expense`, que contém descrição, valor, data e notas. `User` representa o operador.

```mermaid
erDiagram
    ARTWORK ||--o{ PRODUCT_VARIANT : possui
    ARTWORK ||--o{ TRANSACTION_ITEM : referencia
    PRODUCT_VARIANT o|--o{ TRANSACTION_ITEM : configura
    TRANSACTION ||--o{ TRANSACTION_ITEM : contem
    TRANSACTION o|--o{ EXPENSE : vincula
    EXPENSE_CATEGORY ||--o{ EXPENSE : classifica
```

As referências preservam registros históricos e impedem exclusões físicas de entidades referenciadas. A validação de tipos e da comercialização única será aplicada no fluxo de registro.

## Extensão do MVP

A extensão adiciona suggested_price_cents e archived_at a artworks, archived_at a product_variants e cancelled_at e paid_at a transactions. Consulte mvp-catalogo.md e tipos-do-dominio.md para os valores e regras.

## Consultas de movimentações

A migration de índices acelera filtros por tipo, cancelamento e data e a consulta de itens por obra e movimentação. A disponibilidade de originais será derivada das movimentações não canceladas.
