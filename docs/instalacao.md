# Instalação de desenvolvimento

Instale PHP 8.3 ou superior com PDO SQLite, Composer e Node.js 22 com npm.

Na raiz do projeto, execute os comandos no PowerShell.

```powershell
composer install
npm.cmd ci
Copy-Item .env.example .env
php artisan key:generate
npm.cmd run build
```

Para preparar um banco de desenvolvimento novo fora do código, execute os comandos abaixo. Preserve bancos existentes e faça backup antes de aplicar migrations.

```powershell
$data = Join-Path $env:LOCALAPPDATA 'AtelieFinanceiro\development'
New-Item -ItemType Directory -Path $data -Force
$env:DB_DATABASE = Join-Path $data 'atelie.sqlite'
if (-not (Test-Path -LiteralPath $env:DB_DATABASE)) { New-Item -ItemType File -Path $env:DB_DATABASE }
php artisan migrate
```

Inicie com `./scripts/start-dev.ps1` e abra `http://127.0.0.1:8000`. O script usa o mesmo caminho de dados. A página inicial direciona para a entrada da conta. Ainda não há credenciais de operador confirmadas para este ambiente.

Para validar o projeto, execute `php artisan test`, `npm.cmd run build` e `npx.cmd tsc --noEmit`. O script é destinado ao desenvolvimento e requer PHP instalado.

Consulte [Execução local e hospedagem](execucao-e-hospedagem.md) para entender o script e a implantação.
