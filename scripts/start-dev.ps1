$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$dataDirectory = Join-Path $env:LOCALAPPDATA 'AtelieFinanceiro\development'
New-Item -ItemType Directory -Path $dataDirectory -Force | Out-Null
$databasePath = Join-Path $dataDirectory 'atelie.sqlite'
if (-not (Test-Path -LiteralPath $databasePath)) {
    New-Item -ItemType File -Path $databasePath | Out-Null
}
$env:DB_CONNECTION = 'sqlite'
$env:DB_DATABASE = $databasePath
Push-Location $projectRoot
try {
    php artisan serve --host=127.0.0.1 --port=8000
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
    Pop-Location
}
