# Execução local e hospedagem

## Desenvolvimento no Windows

O arquivo scripts/start-dev.ps1 é um atalho para iniciar o servidor PHP de desenvolvimento. Ele seleciona o banco SQLite local, prepara a pasta temporária e aplica os limites de upload de 50 MB por arquivo e 55 MB por requisição. Os parâmetros valem somente para o processo iniciado pelo script.

Execute ./scripts/start-dev.ps1 para usar o banco padrão em LocalAppData. Para usar um banco existente em outro caminho, execute ./scripts/start-dev.ps1 -DatabasePath seguido do caminho completo. Encerre com Ctrl+C.

É possível usar php artisan serve durante o desenvolvimento. Nesse caso, os limites de upload vêm da configuração do PHP usada pelo servidor. O script reúne a configuração local para evitar essa preparação manual.

## Hospedagem

O script PowerShell é destinado ao desenvolvimento e não é necessário em produção. Configure o servidor HTTP da hospedagem para executar a aplicação Laravel com a pasta public como raiz. A configuração do PHP usado pelo servidor deve permitir o tamanho de upload desejado e um corpo de requisição um pouco maior. Para o limite atual da aplicação, use upload_max_filesize=50M e post_max_size=55M e confira também o limite de corpo de requisição da hospedagem.

Instale as dependências PHP com Composer, gere os arquivos de frontend com npm ci e npm run build e configure o ambiente de produção com o banco escolhido. Aplique as migrations com php artisan migrate após o backup do banco. Prepare a chave da aplicação no ambiente de destino conforme o processo de implantação.

As pastas storage e bootstrap/cache precisam permitir gravação pelo processo PHP. As imagens ficam no disco local configurado pelo Laravel, normalmente em storage/app/private/artworks. Preserve esse diretório entre implantações e inclua as imagens no backup junto ao banco. Em hospedagens com armazenamento temporário ou múltiplas instâncias, configure um disco persistente compartilhado e adapte o disco usado pelo catálogo.

A imagem padrão é um arquivo estático em public/images/artwork-placeholder.svg e acompanha a aplicação.
