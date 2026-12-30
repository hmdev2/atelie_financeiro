param([string]$DatabasePath)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$dataDirectory = Join-Path $env:LOCALAPPDATA 'AtelieFinanceiro\development'
New-Item -ItemType Directory -Path $dataDirectory -Force | Out-Null
if (-not $DatabasePath) {
    $DatabasePath = Join-Path $dataDirectory 'atelie.sqlite'
}
if (-not (Test-Path -LiteralPath $databasePath)) {
    New-Item -ItemType File -Path $databasePath | Out-Null
}
$uploadDirectory = Join-Path $projectRoot 'storage/framework/uploads'
New-Item -ItemType Directory -Path $uploadDirectory -Force | Out-Null
$env:DB_CONNECTION = 'sqlite'
$env:DB_DATABASE = $databasePath
Push-Location $projectRoot
try {
    $router = (Resolve-Path 'vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php').Path
    Push-Location 'public'
    try {
        # Keep PHP diagnostics in the terminal so they do not corrupt HTML or Inertia responses.
        php -d "upload_tmp_dir=$uploadDirectory" -d upload_max_filesize=50M -d post_max_size=55M -d display_errors=0 -d log_errors=1 -S 127.0.0.1:8000 $router
    } finally {
        Pop-Location
    }
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
    Pop-Location
}
