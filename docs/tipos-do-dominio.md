# Tipos do domínio

Os enums PHP em app/Enums definem os valores persistidos.

- ArtworkType usa original e reproduction.
- TransactionType usa sale e donation.
- PaymentStatus usa pending e paid.

As colunas existentes continuam como strings para compatibilidade com registros anteriores. Os formulários validam os valores aceitos. Os modelos convertem centavos em inteiros e datas em objetos de data quando aplicável.

Arquivamento é independente do status operacional da obra. Um registro arquivado conserva suas relações. A disponibilidade de originais vendidos será implementada no fluxo de movimentações.
Os contratos TypeScript compartilhados estão em resources/js/types/domain.ts. Paginated descreve a resposta paginada do Laravel. Formulários mantêm valores monetários em centavos.
