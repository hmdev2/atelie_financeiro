# Backup e restauração

O fluxo visual de backup está previsto no roadmap. Na execução de desenvolvimento, o banco fica em `%LOCALAPPDATA%\AtelieFinanceiro\development\atelie.sqlite`.

Para uma cópia manual, encerre a aplicação e copie o arquivo SQLite para uma pasta de backup fora do repositório. Guarde a cópia em local privado. Para restaurar, encerre a aplicação, preserve uma cópia do banco atual e substitua o arquivo pelo backup escolhido. Reinicie a aplicação e confira os registros.
